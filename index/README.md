# Passionis Marketing — Local helpers

What I changed:
- Removed the old "صناع النمو" sections and replaced them with a `Partners / Logos` section using the Drive file IDs you provided.
- Added helper scripts in the `.vscode/` folder to work locally:
  - `serve.py` — simple static server to open the site locally.
  - `download_assets.py` — download Drive files by ID into `./assets/` (requires `requests`).
  - `info_tool.cpp` — small C++ utility (C++17) to list files in `./assets/` and print sizes.

Quick start

1) Preview the site locally (Python 3 built-in server):

```powershell
# from the repository root
python .vscode\serve.py 8000
# or
python -m http.server 8000
```

2) Download the three logos you shared (replace IDs if different):

```powershell
pip install requests
python .vscode\download_assets.py 15q5ot0i1Eo6oQuWHH04aIc6BkPJkTxxk 1GtofmBvSIdQ2GVk64j3Ywg2lwokQy0lR 16E_xQ4ijbIWyUYR8_04TE0bmHWBECWCU
```

The script will create an `assets/` folder and save the files there.

3) Build and run the C++ info tool (requires a C++17 compiler):

```powershell
# with g++
g++ -std=c++17 .vscode\info_tool.cpp -o info_tool
./info_tool
```

Notes & next steps
- If you want the logos embedded locally in the page (faster and offline), run `download_assets.py`, then update the `<img src="...">` attributes in `home.html` to point to `assets/filename.ext`.
- I left visual styles intact; if you want the logos placed differently or named/labelled in Arabic, tell me how you want the layout and I will refine.
- If you prefer the download script to use the Drive "export=download" flow or the Drive API for large files, I can implement that too (requires OAuth credentials).
