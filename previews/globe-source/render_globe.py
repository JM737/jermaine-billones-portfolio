"""Render the original cyan globe with rigid, orthographic 3D rotation.

Requires Python, NumPy and Pillow. Run this script to regenerate the adjacent
Wireframe-Earth.gif, or pass --views <path.png> to inspect four angles.
The two PNG assets are the unchanged materials from the original animation.
"""
from pathlib import Path
import json
import math
import sys

import numpy as np
from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parent
ATLAS_W, ATLAS_H = 3072, 1536
WIDTH, HEIGHT = 640, 346
FRAMES = 450
DELAY_MS = 40
SAMPLES = 2
OUTPUT = ROOT.parent / 'Wireframe-Earth.gif'
RESAMPLE = Image.Resampling.LANCZOS


class Globe:
    def __init__(self, surface):
        w, h = (WIDTH * SAMPLES, HEIGHT * SAMPLES)
        yy, xx = np.mgrid[:h, :w].astype(np.float32)
        radius = .442 * HEIGHT * SAMPLES
        x = (xx + .5 - w * .492) / radius
        y = (h * .493 - (yy + .5)) / radius
        r = np.hypot(x, y)
        inside = r < 1.
        self.where = np.where(inside)
        z = np.sqrt(np.maximum(1. - r ** 2, 0.))
        lat0, lean = np.radians((5.5, 6.5))
        east = x * np.cos(lean) - y * np.sin(lean)
        up = x * np.sin(lean) + y * np.cos(lean)
        # Orthographic rays meet the visible hemisphere at (east, up, +z).
        # The old renderer sampled the FAR perspective intersection for the
        # foreground, expanding the map and wrapping it beyond the horizon.
        # A single radius and fixed camera keep the silhouette circular, while
        # longitude rotation moves a rigid spherical surface at constant speed.
        pole_axis = up * np.cos(lat0) + z * np.sin(lat0)
        latitude = np.arcsin(np.clip(pole_axis, -1., 1.))
        lon_delta = np.arctan2(east, z * np.cos(lat0) - up * np.sin(lat0))
        # Convert the angular extent of a screen sample to a texture level.
        # This prevents thin lines from flashing as they approach the horizon.
        cu, su = np.cos(lon_delta), np.sin(lon_delta)
        dx = cu * np.gradient(su, axis=1) - su * np.gradient(cu, axis=1)
        dy = cu * np.gradient(su, axis=0) - su * np.gradient(cu, axis=0)
        fu = np.hypot(dx, dy) * ATLAS_W / (2 * np.pi)
        fv = np.hypot(*np.gradient(latitude)) * ATLAS_H / np.pi
        lod = np.clip(np.log2(np.maximum(1., np.maximum(fu, fv))) - .55, 0, 5)[inside]
        central_lon = np.radians(-15.)
        lon = ((lon_delta + central_lon) / (2 * np.pi) + .5)[inside].astype(np.float32)
        v = (.5 - latitude / np.pi)[inside].astype(np.float32)
        self.levels = []
        for level in range(7):
            if level:
                surface = surface.resize(tuple(s // 2 for s in surface.size), Image.Resampling.BOX)
            tw, th = surface.size
            tex = np.asarray(surface, dtype=np.uint8).reshape(-1, 3)
            # A compressed subset for each texture level keeps frame rendering fast.
            indices = np.flatnonzero((lod > level - 1.) & (lod < level + 1.))
            if not len(indices):
                continue
            weights = (1. - np.abs(lod[indices] - level)).astype(np.float32)[:, None]
            ux = lon[indices] * tw - .5
            ux_i = np.floor(ux).astype(np.int32)
            ux_f = (ux - ux_i).astype(np.float32)
            vy = np.clip(v[indices] * th - .5, 0., th - 1.001)
            vy_i = np.floor(vy).astype(np.int32)
            vy_f = (vy - vy_i).astype(np.float32)[:, None]
            self.levels.append((indices, tex, tw, ux_i, ux_f, vy_i * tw,
                                weights * (1. - vy_f), weights * vy_f))
        self.n = len(v)
        lit = np.clip(.19 * x + .85 * y + .45 * z, 0., 1.)
        upper = np.clip(.48 + .51 * y + .12 * x, 0., 1.)
        ambient = (.56 + .52 * lit + .11 * y) * (1. + 1.07 * (1. - z) ** 1.65 * (.19 + .81 * upper))
        self.light = ambient[inside, None].astype(np.float32)
        # A faint view of the far-side wire lattice through the dark oceans
        # gives the open mesh a second depth as the two sides pass each other.
        rear_lon = np.arctan2(east, -z * np.cos(lat0)
                              - up * np.sin(lat0)) + central_lon
        rear_lat = np.arcsin(np.clip(up * np.cos(lat0)
                                     - z * np.sin(lat0), -1., 1.))
        rear_tex = Image.open(ROOT / 'ocean-lattice.png').convert('L').resize(
            (ATLAS_W // 3, ATLAS_H // 3), Image.Resampling.BOX)
        self.rw, rh = rear_tex.size
        self.rear = np.asarray(rear_tex, dtype=np.float32).ravel() / 255.
        rx = ((rear_lon[inside] / (2 * np.pi) + .5) * self.rw - .5).astype(np.float32)
        ry = np.clip((.5 - rear_lat[inside] / np.pi) * rh - .5, 0., rh - 1.001)
        self.rxi, self.ryi = np.floor(rx).astype(np.int32), np.floor(ry).astype(np.int32)
        self.rxf, self.ryf = (rx - self.rxi).astype(np.float32), (ry - self.ryi).astype(np.float32)
        self.ryi *= self.rw
        self.rear_strength = ((.37 + .4 * (1. - z[inside]) + .17 * (1. - y[inside]))[:, None]
                              * np.array([17., 26., 31.], np.float32))
        self.lower_wire_light = ((.10 + 1.20 * np.maximum(-y[inside], 0.) ** .85)[:, None]
                                 * np.array([.41, .65, .57], np.float32))
        # Keep the atmospheric rim and key light fixed while the surface turns.
        # Preserve the original artwork's stronger cyan light at high latitudes.
        edge = np.power(1. - z, 3.8) * (.27 + .73 * upper)
        lip = np.exp(-np.abs(1. - r) * radius / (1.1 * SAMPLES)) * (.27 + .73 * upper)
        self.add = (edge[inside,None] * np.array([2., 29., 27.], np.float32)
                    + lip[inside,None] * np.array([14., 86., 80.], np.float32)
                    + lit[inside,None] * np.array([.5, 4.0, 6.], np.float32))
        out_dist = np.maximum(r - 1., 0.) * radius / SAMPLES
        glow = (np.exp(-out_dist / 5.2) * (.16 + .84 * upper)
                + .41 * np.exp(-out_dist / 14.) * (.11 + .89 * upper))
        background = glow[:, :, None] * np.array([1., 15., 23.], np.float32)
        background += ((lip * (r >= 1.))[:, :, None] * np.array([5., 40., 44.], np.float32))
        self.back = np.uint8(np.clip(background, 0., 255.))
        self.bloom_tint = np.array([.09, .39, .38], np.float32)

    def frame(self, index):
        turn = (index % FRAMES) / FRAMES
        rgb = np.zeros((self.n, 3), dtype=np.float32)
        for ix, tex, tw, xi, xf, row, weight_top, weight_bottom in self.levels:
            shift = -turn * tw
            si = math.floor(shift)
            dx = xf + (shift - si)
            carry = dx >= 1.
            u = (xi + si + carry) % tw
            u1 = (u + 1) % tw
            a, b = row + u, row + u1
            part = (dx - carry)[:, None]
            rgb[ix] += (tex[a] * (1. - part) + tex[b] * part) * weight_top
            rgb[ix] += (tex[a + tw] * (1. - part) + tex[b + tw] * part) * weight_bottom
        shift = -turn * self.rw
        dx = self.rxf + (shift - math.floor(shift))
        carry = dx >= 1.
        u = (self.rxi + math.floor(shift) + carry) % self.rw
        a, b = self.ryi + u, self.ryi + (u + 1) % self.rw
        part = dx - carry
        rear_sample = ((self.rear[a] * (1. - part) + self.rear[b] * part) * (1. - self.ryf)
                       + (self.rear[a + self.rw] * (1. - part) + self.rear[b + self.rw] * part) * self.ryf)
        through = np.clip(1. - rgb[:, 1] / 125., 0., 1.) * rear_sample
        silver_wire = np.maximum(rgb[:, 0] - .25 * rgb[:, 1], 0.)
        screen = self.back.copy()
        screen[self.where] = np.uint8(np.clip(rgb * self.light + self.add +
                                              silver_wire[:,None] * self.lower_wire_light +
                                              through[:,None] * self.rear_strength + .5, 0., 255.))
        im = Image.fromarray(screen).resize((WIDTH, HEIGHT), RESAMPLE)
        strength = im.getchannel('G').point(lambda c: max(0, c - 32) * 1.23)
        halo = np.asarray(strength.filter(ImageFilter.GaussianBlur(2.1)), dtype=np.float32)
        halo += .32 * np.asarray(strength.filter(ImageFilter.GaussianBlur(6.4)))
        return Image.fromarray(np.uint8(np.clip(np.asarray(im) + halo[:, :, None] * self.bloom_tint, 0, 255)))


def palette_for(globe):
    # The shared palette gives each underlying colour the same index through the loop.
    swatches = []
    for frame in np.linspace(0, FRAMES, 10, endpoint=False).astype(int):
        im = globe.frame(frame)
        swatches.append(np.asarray(im)[10:HEIGHT-8:2, WIDTH // 2-165:WIDTH // 2+165:2])
    sheet = Image.fromarray(np.concatenate(swatches))
    return sheet.quantize(colors=64, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)


def render():
    surface_path = ROOT / 'earth-material.png'
    # Reuse the original artwork unchanged; this is a projection/motion fix.
    surface = Image.open(surface_path).convert('RGB')
    globe = Globe(surface)
    print('Built the spherical surface and lighting.', flush=True)
    if '--views' in sys.argv:
        sample = Image.new('RGB', (WIDTH * 2, HEIGHT * 2))
        for view, idx in enumerate([0, FRAMES // 4, FRAMES // 2, 3 * FRAMES // 4]):
            sample.paste(globe.frame(idx), ((view % 2) * WIDTH, (view // 2) * HEIGHT))
        sample.save(Path(sys.argv[sys.argv.index('--views') + 1]))
        return
    palette = palette_for(globe)
    frames = []
    for index in range(FRAMES):
        frame = globe.frame(index).quantize(palette=palette, dither=Image.Dither.NONE)
        frames.append(frame)
        if (index + 1) % 50 == 0:
            print(f'Rendered {index + 1} of {FRAMES} frames.', flush=True)
    candidate = OUTPUT.with_name(OUTPUT.stem + '.candidate.gif')
    frames[0].save(candidate, format='GIF', save_all=True, append_images=frames[1:],
                   loop=0, duration=DELAY_MS, disposal=1, optimize=False,
                   palette=bytes(palette.getpalette()))
    # Decode the delivered file. Check all timings and compare the wraparound
    # with adjacent frames so a frozen or duplicated end frame cannot pass.
    delta = []
    with Image.open(candidate) as anim:
        assert anim.format == 'GIF' and anim.size == (WIDTH, HEIGHT)
        assert anim.n_frames == FRAMES and anim.info.get('loop') == 0
        previous = first = None
        for idx in range(anim.n_frames):
            anim.seek(idx)
            assert anim.info.get('duration') == DELAY_MS
            pixels = np.asarray(anim.convert('RGB')).astype(np.int16)
            if previous is None:
                first = pixels
            else:
                delta.append(float(np.abs(pixels - previous).mean()))
            previous = pixels
        seam = float(np.abs(previous - first).mean())
        assert min(delta) > 0.05 and 0.60 < seam / np.median(delta) < 1.55
    candidate.replace(OUTPUT)
    globe.frame(0).save(OUTPUT.with_name('Wireframe-Earth-poster.png'))
    print(json.dumps(dict(path=str(OUTPUT), frames=FRAMES, loop=0, seconds=FRAMES*DELAY_MS/1000,
                          size=OUTPUT.stat().st_size, seam_step=round(seam, 3),
                          ordinary_step=round(float(np.median(delta)), 3))), flush=True)


if __name__ == '__main__':
    render()
