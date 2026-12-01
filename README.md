# Weather Dashboard

A modern, responsive weather application that displays current weather conditions, air quality metrics, hourly forecasts, and weekly forecasts for any city worldwide.

🌐 **Live Demo**: [https://code-gamerr.github.io/ReactForge-Day4/](https://code-gamerr.github.io/ReactForge-Day4/)

## Features

- 🔍 **City Search** - Search for weather data by city name
- 🌡️ **Current Weather** - Real-time temperature, weather conditions, and description
- 💨 **Air Conditions** - Humidity, wind speed, cloud coverage, and feels-like temperature
- ⏰ **Hourly Forecast** - Next 6 hours of weather with temperature and icons
- 📅 **Weekly Forecast** - 5-day forecast with daily temperatures and conditions

## Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with glassmorphism design

### APIs
- **Open-Meteo Geocoding API** - Convert city names to coordinates (no API key required)
- **Open-Meteo Forecast API** - Weather data and forecasts (no API key required)

### Testing & Quality
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing
- **ESLint** - Code linting
- **Gitleaks** - Secret scanning
- **Semgrep** - Security analysis

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/code-gamerr/ReactForge-Day4.git
   cd ReactForge-Day4
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── App.jsx              # Main component with API integration
├── App.css              # Global styles
├── main.jsx             # Application entry point
└── components/
    ├── SearchBar.jsx       # City search input
    ├── CurrentWeather.jsx  # Current temperature display
    ├── AirCondition.jsx    # Humidity, wind, clouds info
    ├── HourlyForecast.jsx  # Hourly weather forecast
    └── WeeklyForecast.jsx  # 5-day forecast
```

## APIs Used

This application uses the free [Open-Meteo API](https://open-meteo.com/):

- **Geocoding API** - Converts city names to latitude/longitude coordinates
- **Forecast API** - Provides current weather, hourly forecasts, and daily forecasts

No API key is required for Open-Meteo, making the application completely free to run and deploy.

## Deployment

This project is configured for automatic deployment to GitHub Pages. Every push to the `main` branch triggers a deployment.

### Setting Up GitHub Pages (Repository Owner)

1. Go to repository Settings → Pages
2. Under "Build and deployment", set Source to: **GitHub Actions**
3. The site will be automatically deployed on the next push to main

## CI/CD

The project includes comprehensive GitHub Actions workflows:

- **CI Pipeline** - Runs linting, building, testing, and security audits
- **Security Scanning** - Gitleaks for secrets and Semgrep for code analysis
- **Deployment** - Automatic deployment to GitHub Pages

## Security

See [SECURITY.md](SECURITY.md) for information about known security issues and how to report vulnerabilities.

## License

This project is open source and available for educational purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
