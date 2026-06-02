# Real-Time Weather Dashboard

A comprehensive, data-driven web application designed to fetch, parse, and display live meteorological data from a public REST API using asynchronous JavaScript. This project serves as Task 3 for the Web Development Internship at Thiranex, focusing on managing network-level operations, application state, and dynamic user interfaces without external dependencies or frameworks.

## Project Architecture & API Chaining

Because the core weather engine requires precise geographical coordinates (latitude and longitude) rather than string text, the dashboard implements an asynchronous API chain to fulfill a single user request:

1. **Geocoding Phase**: Captures the user's string input (city name) and queries the Open-Meteo Geocoding API to retrieve exact coordinates and validation data.
2. **Validation Phase**: Processes the response object to confirm the location exists before proceeding.
3. **Weather Fetch Phase**: Feeds the isolated latitude and longitude coordinates into the Open-Meteo Forecast API to pull high-fidelity, real-time current conditions.
4. **Render Phase**: Mutates the DOM to replace loading states with the formatted weather metrics.

---

## Technical Features

### Asynchronous Flow Control (Async/Await)
The application avoids callback nesting and promise-chaining complexity by utilizing ES6+ `async/await` syntax. This ensures that network requests run sequentially where dependencies exist (e.g., waiting for coordinates before asking for the weather) while keeping the execution engine non-blocking.

### Structural JSON Parsing & Destructuring
The application extracts specific properties from deeply nested API response payloads. Using JavaScript object destructuring, it surgically extracts variables such as `latitude`, `longitude`, `name`, and `country` from complex arrays, mitigating the risk of runtime reference errors.

### Comprehensive Error Handling
A centralized `try/catch` block handles execution risks at multiple levels:
* **Network Failures**: Catches HTTP errors via checking `response.ok` flags.
* **Data Validation Failures**: Evaluates if the API returned an empty results array, explicitly throwing custom errors when a city name cannot be identified.
* **UI Resilience**: Automatically catches failures, hides stale data cards, and presents a clean, localized error banner to the user instead of letting the application freeze or crash silently.

### Dynamic DOM Manipulation
The user interface transitions smoothly between three distinct states via JavaScript class updates:
* **Idle/Search State**: Awaits user input.
* **Loading State**: Displays visual feedback during active asynchronous network requests.
* **Success/Error State**: Dynamically builds and injects HTML templates containing real-time values for temperature, humidity, and wind speed, or triggers error messages.
