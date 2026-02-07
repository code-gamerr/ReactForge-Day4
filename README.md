# Weather Dashboard

A React weather application that displays current weather conditions, air quality metrics, hourly forecasts, and weekly forecasts for any city.

## Features

- **Search by City** - Enter any city name to get weather data
- **Current Weather** - Displays temperature, weather icon, and description
- **Air Conditions** - Shows humidity, wind speed, cloud coverage, and feels-like temperature
- **Hourly Forecast** - 6-hour forecast with temperature and icons
- **Weekly Forecast** - 5-day forecast with daily temperatures

## Tech Stack

- React.js
- OpenWeatherMap API
- CSS with glassmorphism design

## Getting Started

### Prerequisites

- Node.js installed on your machine

### Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd reactforge-day-4
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── App.js              # Main component with API calls
├── App.css             # Global styles
└── components/
    ├── SearchBar.jsx       # City search input
    ├── CurrentWeather.jsx  # Current temperature display
    ├── AirCondition.jsx    # Humidity, wind, clouds info
    ├── HourlyForecast.jsx  # Today's hourly forecast
    └── WeeklyForecast.jsx  # 5-day forecast
```

## API

This app uses the [OpenWeatherMap API](https://openweathermap.org/api):
- Current Weather Data API
- 5 Day / 3 Hour Forecast API
