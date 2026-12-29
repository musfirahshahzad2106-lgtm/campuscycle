# Dataset guide
CampusCycle uses the Kaggle Bike Sharing Demand training data: one row per hour, 10,886 rows, from 2011 and 2012.
Columns: datetime, season (1 spring, 2 summer, 3 fall, 4 winter), holiday, workingday, weather, temp (Celsius), atemp (feels-like temperature), humidity, windspeed, casual, registered and count.
Weather codes: 1 clear or partly cloudy, 2 mist or cloudy, 3 light rain or light snow, 4 heavy rain or snow.
count is the total number of rentals in that hour and equals casual plus registered, so casual and registered are not used as model inputs.
The data describes a city bike sharing system, not a real university campus.
