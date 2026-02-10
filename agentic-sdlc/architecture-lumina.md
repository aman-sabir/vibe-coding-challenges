# Lumina Weather - Technical Architecture

**Version**: 1.0  
**Date**: 2026-02-09  
**Architect**: Architect Agent  

---

## 2. System Overview
Lumina Weather follows a modern Client-Server architecture. The frontend is a highly interactive React application, while the backend is a robust TypeScript service that acts as an orchestration layer for third-party weather data.

## 3. Technology Stack
- **Frontend**: React (JS) with Vite, Vanilla CSS for styling.
- **Backend**: Node.js with TypeScript, Express.js.
- **Data Source**: OpenWeatherMap API.
- **Tools**: Axios for HTTP requests, Lucide-React for iconography.

## 4. Component Architecture

![Component Diagram](lumina_component_diagram.png)

### Frontend (React)
- **`App`**: Main entry point, manages global state (units, theme).
- **`SearchBar`**: City input with error handling.
- **`WeatherDashboard`**: Main container for current weather.
- **`ForecastGrid`**: Displays the 5-day forecast.
- **`WeatherIcon`**: Functional component to map condition codes to SVGs.
- **`UnitToggle`**: Switcher for C/F.

### Backend (Node.js/TS)
- **`WeatherController`**: Handles incoming API requests.
- **`WeatherService`**: Orchestrates calls to OpenWeatherMap and data normalization.
- **`OpenWeatherClient`**: Specialized client for external API interaction.
- **`Middleware`**: Basic input validation and error handling.

## 5. Data Schema

### `CurrentWeather` (Normalized)
```typescript
interface CurrentWeather {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  iconCode: string;
  timestamp: string;
}
```

### `ForecastEntry` (Normalized)
```typescript
interface ForecastEntry {
  date: string;
  highTemp: number;
  lowTemp: number;
  condition: string;
  iconCode: string;
}
```

## 6. API Endpoints (Summary)
- `GET /api/weather?city={city}&units={metric|imperial}`: Returns `CurrentWeather`.
- `GET /api/forecast?city={city}&units={metric|imperial}`: Returns `ForecastEntry[]`.

## 7. Data Flow

```mermaid
graph TD
    User([User]) -->|Inputs City| SearchBar[SearchBar]
    SearchBar -->|Request Weather| WeatherController[WeatherController]
    WeatherController -->|Validate| Middleware[Middleware]
    Middleware -->|Forward| WeatherService[WeatherService]
    WeatherService -->|Fetch Data| OpenWeatherMap[OpenWeatherMap API]
    OpenWeatherMap -->|Return JSON| WeatherService
    WeatherService -->|Normalize Data| WeatherController
    WeatherController -->|Return Response| WeatherDashboard[WeatherDashboard]
    WeatherDashboard -->|Render| ForecastGrid[ForecastGrid]
```

## 8. Non-Functional Specifications
- **Security**: Hide API keys on the backend using environment variables.
- **Performance**: Simple caching (in-memory) for frequent city requests.
- **UX**: Smooth CSS transitions between weather states.
