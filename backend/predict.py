from datetime import datetime
from pathlib import Path

import joblib
import pandas as pd
from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter()
model = joblib.load(Path(__file__).parent / "model.joblib")


class Inputs(BaseModel):
    when: datetime
    season: int = Field(ge=1, le=4)
    weather: int = Field(ge=1, le=4)
    holiday: int = Field(ge=0, le=1)
    workingday: int = Field(ge=0, le=1)
    temp: float = Field(ge=-20, le=50)
    humidity: float = Field(ge=0, le=100)
    windspeed: float = Field(ge=0, le=100)


@router.post("/api/predict")
def predict(data: Inputs):
    row = data.model_dump()
    when = row.pop("when")
    row.update(hour=when.hour, weekday=when.weekday(), month=when.month, year=when.year)
    # same column order as in training
    table = pd.DataFrame([row])[list(model.feature_names_in_)]
    return {"predicted_rentals": max(0, round(float(model.predict(table)[0])))}
