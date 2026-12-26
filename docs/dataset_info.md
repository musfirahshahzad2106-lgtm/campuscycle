# Dataset Information

Name: Bike Sharing Demand (Kaggle)
Link: https://www.kaggle.com/c/bike-sharing-demand
File used: train.csv (one row per hour)

## Columns
- datetime: date and hour
- season: 1 spring, 2 summer, 3 fall, 4 winter
- holiday: 1 if holiday, else 0
- workingday: 1 if not a weekend or holiday, else 0
- weather: 1 clear, 2 mist/cloudy, 3 light rain/snow, 4 heavy rain/snow
- temp: temperature in Celsius
- atemp: "feels like" temperature
- humidity: humidity in percent
- windspeed: wind speed
- casual: rentals by non-registered users
- registered: rentals by registered users
- count: total rentals (what we want to predict)