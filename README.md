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

## Remaining roadmap

- Add team logos
- Deploy the predictor
- Add an authentication system
