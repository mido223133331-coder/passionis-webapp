"""
Download files from Google Drive (by file ID) into ./assets/
Usage:
  pip install requests
  python download_assets.py 15q5... 1Gto... 16E_...
This script constructs a direct 'uc?export=view&id=FILE_ID' link and downloads the content.
"""
import os
import sys
from urllib.parse import urlencode

try:
    import requests
except ImportError:
    print('Please install requests: pip install requests')
    sys.exit(1)

OUT_DIR = 'assets'
os.makedirs(OUT_DIR, exist_ok=True)

if len(sys.argv) < 2:
    print('Usage: python download_assets.py FILE_ID [FILE_ID ...]')
    sys.exit(1)

for fid in sys.argv[1:]:
    url = f'https://drive.google.com/uc?export=view&id={fid}'
    print('Downloading', url)
    try:
        r = requests.get(url, stream=True, timeout=20)
        r.raise_for_status()
        # try to derive filename from headers or fallback
        fname = r.headers.get('content-disposition')
        if fname and 'filename=' in fname:
            fname = fname.split('filename=')[-1].strip('"')
        else:
            fname = f'{fid}.bin'
        path = os.path.join(OUT_DIR, fname)
        with open(path, 'wb') as f:
            for chunk in r.iter_content(8192):
                if chunk:
                    f.write(chunk)
        print('Saved ->', path)
    except Exception as e:
        print('Failed to download', fid, e)
