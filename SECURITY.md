# Security Policy

## Known Security Issues

### Leaked API Key in Git History

An OpenWeatherMap API key was previously hardcoded in `src/App.js` and committed to git history. While this key has been removed from the current codebase and the application now uses the keyless Open-Meteo API, the leaked key remains in the git commit history.

**Action Required**: The repository owner must rotate the OpenWeatherMap API key to prevent unauthorized usage.

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it by creating a private security advisory on GitHub or by contacting the repository owner directly.

Please do not report security vulnerabilities through public GitHub issues.
