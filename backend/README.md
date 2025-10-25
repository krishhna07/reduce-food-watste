# Backend (Flask)

This folder contains a minimal Flask backend for the Food Waste Reduction App used for local development/demo purposes.

Endpoints:
- GET /api/health — health check
- GET /api/items — list of sample food items
- GET /api/items/<id> — single item
- POST /api/feedback — accept JSON feedback

Quick start (PowerShell):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
# Run the server on port 5000
python app.py
```

Or with flask CLI (after activation):

```powershell
$env:FLASK_APP = "app.py"
$env:FLASK_ENV = "development"
flask run --port 5000
```

The Flask app serves the static frontend and provides the `/api` endpoints. See the top-level README for run instructions.
