# Examples: Node (Express), Python (Flask), PHP

This `examples/` folder provides minimal servers you can use to run the static site (`index.html`) and a small `/api/health` endpoint for testing.

Notes:
- Each example serves the project root (one level up) as the static site. Run the server from the example folder or with the provided commands below.
- These are minimal development examples only. Do not use as production deployment without hardening.

Node (Express)
--------------
Requirements: Node.js (>= 14)

Run:

```powershell
cd "c:\Users\حيكش\Desktop\Passionis marketing\examples\node"
npm install
npm start
```

Then open: `http://localhost:3000/`
Health check: `http://localhost:3000/api/health`

Python (Flask)
---------------
Requirements: Python 3.8+ and a venv

Run:

```powershell
cd "c:\Users\حيكش\Desktop\Passionis marketing\examples\python"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Then open: `http://localhost:5000/`
Health check: `http://localhost:5000/api/health`

PHP (built-in server)
---------------------
Requirements: PHP 7.4+

Run (from repository root):

```powershell
cd "c:\Users\حيكش\Desktop\Passionis marketing"
php -S localhost:8080 -t . examples/php/index.php
```

Then open: `http://localhost:8080/`
Health check: `http://localhost:8080/api/health`

Alternative: Use the `serve_local.ps1` PowerShell static server already present if you only need static file serving.
