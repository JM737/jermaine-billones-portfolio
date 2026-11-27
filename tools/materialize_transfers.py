import json, os, shutil, sys, tempfile, urllib.request
from pathlib import Path

def safe_name(name: str) -> str:
    return ''.join(c if c.isalnum() or c in '._-' else '_' for c in name)

def main() -> int:
    destination = Path(sys.argv[1]).resolve()
    destination.mkdir(parents=True, exist_ok=True)
    transfers = json.load(sys.stdin)
    for transfer in transfers:
        target = destination / safe_name(transfer['file_name'])
        request = urllib.request.Request(transfer['download_url'], headers=transfer.get('headers', {}), method='GET')
        fd, temporary = tempfile.mkstemp(dir=destination, prefix=f'.{target.name}.')
        os.close(fd)
        try:
            with urllib.request.urlopen(request, timeout=300) as response, open(temporary, 'wb') as output:
                shutil.copyfileobj(response, output)
            expected = transfer.get('size_bytes')
            if expected is not None and os.path.getsize(temporary) != expected:
                raise RuntimeError(f'incomplete transfer for {target.name}')
            os.replace(temporary, target)
            for item in [*transfer.get('xattrs', []), {'name':'user.library-file-id','value':transfer['library_file_id']}]:
                if sys.platform == 'win32':
                    stream = f"{target}:codex.xattr.{item['name'].encode().hex()}"
                    Path(stream).write_bytes(item['value'].encode())
            print(target)
        finally:
            if os.path.exists(temporary): os.unlink(temporary)
    return 0

if __name__ == '__main__': raise SystemExit(main())
