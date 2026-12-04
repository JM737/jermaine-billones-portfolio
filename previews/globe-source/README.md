# Wireframe Earth animation source

This renderer reuses the original cyan artwork in `earth-material.png` and
`ocean-lattice.png`. The artwork, wire mesh, palette direction, and lighting
are preserved. No artwork or footage from the motion reference is included.

The projection now samples the visible hemisphere of an orthographic sphere.
The original renderer sampled the far perspective intersection for the front
surface, expanding the continents and wrapping them beyond the horizon.
A fixed camera, one radius for both axes, and constant angular speed keep the
globe rigid throughout its rotation.

- Output: `../Wireframe-Earth.gif`, 640 × 346 pixels.
- Timing: 450 frames at 40 ms each (25 fps), one rotation in 18 seconds.
- The final frame advances directly into the first frame, with no repeated endpoint.
- `../wireframe-earth.html` preserves the image's aspect ratio and offers a motion toggle.
- Requires Python with NumPy and Pillow.

From the repository root:

```powershell
python previews/globe-source/render_globe.py
```

To render four sample angles without replacing the GIF:

```powershell
python previews/globe-source/render_globe.py --views preview-angles.png
```

The renderer decodes the completed GIF and checks its dimensions, frame count,
timing, non-frozen frames, and loop transition before replacing the preview.
