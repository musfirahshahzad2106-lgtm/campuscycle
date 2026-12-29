# CampusCycle: Bike Demand Analytics

Predicts and explains hourly bike rental demand, using the Kaggle Bike Sharing Demand data (a city system, used here as a campus scenario).

**Live dashboard:** https://campuscycle-frontend-mjpg.onrender.com
**Backend health:** https://campuscycle-backend-a79f.onrender.com/api/health

The free server sleeps when unused, so the first load can take about a minute.

## Features

* KPI cards, filters, Recharts charts and a data table
* Demand prediction with a Linear Regression model
* RAG assistant that answers with source references

## Technologies

Pandas, NumPy, Matplotlib, Seaborn, scikit-learn, FastAPI, React, Recharts, LangChain, FAISS, Gemini API, Docker, Render.

## Project structure

* `notebooks/` data check, EDA and model training
* `backend/` FastAPI app, model, RAG documents and Dockerfile
* `frontend/` React app
* `docs/` charts, results and screenshots

## Setup

1. Clone the repository. Python 3.12 and Node.js are needed.
2. Download `train.csv` from https://www.kaggle.com/c/bike-sharing-demand into `data/raw/`.
3. Create `.env` in the project folder with `GOOGLE\_API\_KEY=your\_key`.
4. Backend (Windows CMD):

py -3.12 -m venv .venv
       .venv\\Scripts\\activate
       pip install -r backend\\requirements.txt
       cd backend
       uvicorn main:app --reload


5. Frontend (second window):

cd frontend
       npm install
       npm run dev


## Model

Trained on the earlier 80% of dates and tested on the latest 20%. `casual` and `registered` are excluded because they add up to the target. Results are in [docs/model\_results.txt](docs/model_results.txt).

The model underestimates very busy hours and overestimates very quiet ones.

## Screenshots

<img src="docs/screenshots/dashboard.png" width="700">

<img src="docs/screenshots/prediction.png" width="700">

<img src="docs/screenshots/assistant.png" width="700">

## Team

* Musfirah Shahzad: backend, frontend, RAG assistant and deployment
* Ahmad Khan: data analysis, machine learning and prediction

