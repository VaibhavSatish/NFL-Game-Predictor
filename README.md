# NFL Game Predictor

FastAPI trains an XGBoost model on recent NFL play-by-play and schedule data. Express serves the web UI and forwards prediction and live-score requests to FastAPI.

## Current features

- XGBoost spread prediction trained from weighted offensive and defensive EPA features
- Win probabilities and projected scores for a selected matchup
- Current NFL schedule and live-game score ticker
- Automatic fallback to cached NFL schedule data when live scores are unavailable
- Responsive web UI with team-specific colors
- Training-progress status exposed to the UI

## Stack

- **ML/API:** FastAPI, XGBoost, pandas, NumPy, scikit-learn, `nfl_data_py`
- **Web UI:** Express, vanilla HTML/CSS/JavaScript
- **Development:** Concurrent FastAPI and Express processes

## Run locally

```bash
npm install
npm install --prefix frontend
uv venv
uv pip install -r requirements.txt
npm run dev
```

- UI: http://localhost:5001
- FastAPI: http://localhost:8000

## Deploy with Vercel and Render

Deploy the Python API on Render as a **Web Service** from the repository root:

- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

Deploy the frontend on Vercel with `frontend` as the root directory. Use the
`Other` framework preset and set `BACKEND_API_URL` to the Render API's origin,
for example `https://your-api-service.onrender.com` (no path or trailing slash).
The Vercel build generates the frontend's API configuration from this value;
set it for both Preview and Production deployments. The browser then calls the
FastAPI `/api/*` routes directly, so the API must allow cross-origin requests.

The UI reports model-training progress separately from API connectivity.
`Downloading play-by-play data...` at 10% means the API is responding, but its
initial data download has not finished yet; check the Render service logs if it
does not advance.

## Remaining roadmap

- Add team logos
- Deploy the predictor
