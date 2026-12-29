"""Dashboard endpoints: KPIs, chart data and table rows, all with filters."""
from functools import lru_cache
from pathlib import Path

import pandas as pd
from fastapi import APIRouter

router = APIRouter()
ROOT = Path(__file__).parent.parent
PATHS = [Path("/etc/secrets/train.csv"),          # Render secret file
         ROOT / "data" / "train.csv",             # laptop
         ROOT / "data" / "raw" / "train.csv"]


@lru_cache
def load():
    path = next(p for p in PATHS if p.exists())
    df = pd.read_csv(path, parse_dates=["datetime"])
    df["year"] = df["datetime"].dt.year
    df["month"] = df["datetime"].dt.month
    df["hour"] = df["datetime"].dt.hour
    return df


def filtered(year, season, workingday):
    df = load()
    for column, value in [("year", year), ("season", season), ("workingday", workingday)]:
        if value is not None:
            df = df[df[column] == value]
    return df


def averages(df, column):
    result = df.groupby(column)["count"].mean().round(1)
    return [{"name": int(k), "rentals": float(v)} for k, v in result.items()]


@router.get("/api/summary")
def summary(year: int | None = None, season: int | None = None, workingday: int | None = None):
    df = filtered(year, season, workingday)
    if df.empty:
        return {"total": 0, "average": 0, "peak_hour": None, "hours": 0}
    return {"total": int(df["count"].sum()),
            "average": round(float(df["count"].mean()), 1),
            "peak_hour": int(df.groupby("hour")["count"].mean().idxmax()),
            "hours": len(df)}


@router.get("/api/trends")
def trends(year: int | None = None, season: int | None = None, workingday: int | None = None):
    df = filtered(year, season, workingday)
    return {"by_hour": averages(df, "hour"), "by_month": averages(df, "month"),
            "by_weather": averages(df, "weather")}


@router.get("/api/records")
def records(year: int | None = None, season: int | None = None, workingday: int | None = None,
            limit: int = 10):
    df = filtered(year, season, workingday).tail(min(max(limit, 1), 100))
    columns = ["datetime", "temp", "humidity", "weather", "count"]
    return df[columns].assign(datetime=df["datetime"].dt.strftime("%Y-%m-%d %H:%M")).to_dict("records")
