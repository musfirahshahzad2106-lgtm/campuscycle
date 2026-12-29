# \# CampusCycle

# Bike rental demand dashboard with demand prediction and a RAG assistant.

# 

# Live dashboard: PASTE-YOUR-FRONTEND-LINK

# Backend: https://campuscycle-api-k0wg.onrender.com

# 

# \## Technologies

# Pandas, NumPy, Matplotlib, Seaborn, scikit-learn, LangChain, FAISS, Gemini,

# FastAPI, React, Recharts, Docker, Render

# 

# \## Setup

# 1\. Download train.csv from https://www.kaggle.com/c/bike-sharing-demand into data/

# 2\. Create .env in the project folder with GOOGLE\_API\_KEY=your key

# 3\. Backend: pip install -r backend/requirements.txt, then

# &#x20;  cd backend and run: uvicorn main:app --reload

# 4\. Frontend: cd frontend, npm install, npm run dev

# 

# \## Key findings

# \- Demand is highest around 5 pm, with another peak around 8 am.

# \- Demand is higher from May to October.

# \- Temperature is positively and humidity negatively related to rentals.

# 

# \## Model results

# | Model | MAE | RMSE | R2 |

# | --- | --- | --- | --- |

# | Baseline | 176.6 | 233.9 | -0.156 |

# | Linear Regression | 141.7 | 183.7 | 0.287 |

# 

# \## Screenshots

# !\[Dashboard](docs/screenshots/dashboard.png)

# !\[Assistant](docs/screenshots/assistant.png)

# !\[Prediction](docs/screenshots/prediction.png)

# 

# \## Team

# \- Musfirah: backend, dashboard, RAG assistant, Docker, deployment

# \- Ahmad Khan: data analysis, model, prediction feature

