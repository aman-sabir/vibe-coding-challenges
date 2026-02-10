# Proposed User Stories - Lumina Weather (Detailed)

These stories are derived from the approved PRD and Technical Architecture, now including granular implementation tasks.

---

## 1. Project Scaffolding
**Summary**: Initialize Frontend and Backend Projects.
**Acceptance Criteria**:
- **Given** a new project directory
- **When** I run the initialization scripts
- **Then** a Vite-based React project and a TypeScript-based Node.js project should be established.
**Implementation Tasks**:
- **Backend**: 
  - [ ] Initialize Node.js project with TypeScript.
  - [ ] Setup Express.js and essential middleware (CORS, JSON).
- **Frontend**: 
  - [ ] Initialize React project using Vite.
  - [ ] Setup folder structure (components, services, styles).
- **DevOps**:
  - [ ] Configure environment variables (.env) for API keys.

---

## 2. City Search Functionality
**Summary**: Search weather by city name.
**Narrative**: 
- **As a** user
- **I want to** enter a city name into a search bar
- **So that** I can see the weather for that location.
**Acceptance Criteria**:
- **Given** I am on the Lumina Weather home page
- **When** I type "Tokyo" and press Enter
- **Then** the app should fetch and display data for Tokyo.
- **Given** an invalid city name is entered
- **When** I trigger the search
- **Then** a "City not found" error should be displayed.
**Implementation Tasks**:
- **Design**:
  - [ ] Design a sleek, glassmorphic search input with clear focus states.
- **Frontend**:
  - [ ] Create `SearchBar` component with state-controlled input.
  - [ ] Implement search trigger on 'Enter' key and button click.
  - [ ] Handle error states and display the "City not found" message.
- **Testing**:
  - [ ] Integration Test: Verify search input triggers API call.

---

## 3. Current Weather View
**Summary**: Display core weather metrics.
**Narrative**: 
- **As a** user
- **I want to** see the temperature, humidity, and wind speed
- **So that** I know the current atmospheric conditions.
**Acceptance Criteria**:
- **Given** weather data is fetched for a city
- **When** the dashboard loads
- **Then** I should see Temperature, Feels Like, Humidity, and Wind Speed clearly displayed.
**Implementation Tasks**:
- **Design**:
  - [ ] Create a "Hero" weather card with bold typography for the main temperature.
  - [ ] Design a stats grid for Humidity and Wind Speed.
- **Frontend**:
  - [ ] Build `WeatherHero` and `StatsGrid` components.
  - [ ] Map icons (Lucide) to weather condition codes.
- **Testing**:
  - [ ] Visual Test: Verify layout responsiveness on mobile.

---

## 4. 5-Day Forecast Grid
**Summary**: Display a multi-day forecast.
**Narrative**: 
- **As a** planner
- **I want to** see the weather for the next 5 days
- **So that** I can plan my week.
**Acceptance Criteria**:
- **Given** weather data is loaded
- **When** I view the forecast section
- **Then** I should see a grid with 5 columns, each showing: Date, High/Low Temp, and Icon.
**Implementation Tasks**:
- **Design**:
  - [ ] Design a "Forecast Card" that is compact and highlights the trend.
- **Backend**:
  - [ ] Filter raw forecast data (40 timestamps) to extract 5 unique daily summaries.
- **Frontend**:
  - [ ] Build `ForecastGrid` and `ForecastCard` components.
- **Testing**:
  - [ ] Unit Test: Verify filtering logic correctly identifies the 5 distinct days.

---

## 5. Temperature Unit Toggle
**Summary**: Switch between Metric and Imperial units.
**Acceptance Criteria**:
- **Given** the app is in Celsius
- **When** I click the toggle
- **Then** all temperatures convert to Fahrenheit.
**Implementation Tasks**:
- **Frontend**:
  - [ ] Implement `WeatherContext` to manage the `unit` state globally.
  - [ ] Create `UnitToggle` component in the header.
  - [ ] Write conversion utility (or update API calls with the new unit param).
- **Testing**:
  - [ ] Unit Test: Verify `CelsiusToFahrenheit` math.

---

## 6. Weather Service API (Backend Implementation)
**Summary**: Implement weather and forecast endpoints.
**Acceptance Criteria**:
- **Given** a city and unit
- **When** `/api/weather` is called
- **Then** return normalized data.
**Implementation Tasks**:
- **Backend / API**:
  - [ ] Implement `OpenWeatherClient` using Axios.
  - [ ] Create `WeatherController` and `ForecastController`.
  - [ ] Implement data normalization logic to match the architecture schema.
- **Security**:
  - [ ] Ensure API keys are never exposed to the client.
