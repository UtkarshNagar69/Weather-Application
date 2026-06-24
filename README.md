# Weather Application

A simple weather web application that allows users to search for a city and view its **current weather details** such as temperature, humidity, wind speed, and weather condition using the **OpenWeatherMap API**.

This project is built as a beginner-friendly frontend application using **HTML**, **JavaScript**, and **Tailwind CSS**.

---

## 🚀 Features

- Search weather by **city name**
- Fetch **real-time weather data** using OpenWeatherMap API
- Display:
  - City name and country
  - Weather condition
  - Temperature in Celsius
  - Humidity
  - Wind speed
- Handles:
  - Empty input validation
  - Invalid city name errors
  - API fetch errors
- Simple responsive UI styled with **Tailwind CSS**

---

## 🧠 How It Works

The application takes a city name from the user and sends a request to the **OpenWeatherMap Current Weather API**.

If the city is valid, it displays:
- **City name + country**
- **Weather condition**
- **Temperature**
- **Humidity**
- **Wind speed**

If the input is empty or the city is not found, the app shows an appropriate message.

---

## 🛠️ Tech Stack

- **HTML5**
- **JavaScript (Vanilla JS)**
- **Tailwind CSS**
- **OpenWeatherMap API**

---

## 📂 Project Structure

```bash
Weather-Application/
│
├── Weather.html        # Main weather app UI
├── Weather.js          # Weather fetch logic and DOM updates
├── Weather.css         # Tailwind import / custom styles
├── output.css          # Generated Tailwind CSS output
├── package.json
├── package-lock.json
└── README.md

⚙️ Installation & Setup
1) Clone the repository
git clone https://github.com/UtkarshNagar69/Weather-Application.git
2) Move into the project folder
cd Weather-Application
3) Install dependencies
npm install
4) Open the project

Since this is a simple frontend project, you can run it in either of these ways:

Option A: Open directly

Open Weather.html in your browser.

Option B: Use VS Code Live Server

If you use VS Code, install the Live Server extension and run the project from Weather.html.

🔑 API Setup

This project uses the OpenWeatherMap API to fetch weather data.

Steps to use your own API key
Create an account on OpenWeatherMap
Generate your API key
Replace the API key inside Weather.js

Current code format:

let apiKey = "YOUR_API_KEY";

The app fetches weather using this endpoint:

https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric
💻 Usage
Open the application
Enter a city name
Click the Search button
View the weather details for that city

Example details shown:

City: Delhi, IN
Condition: Clouds
Temperature: 31°C
Humidity: 58%
Wind Speed: 3.4 m/s
📌 Validation & Error Handling

The application currently handles these cases:

Empty input

If the user clicks search without entering a city name:

A message is shown asking the user to enter a city
Invalid city

If the city is not found in the API:

The app displays “City Not Found...”
API / network error

If the weather data cannot be fetched:

The app shows an error message

📚 Concepts Used in This Project

This project is useful for learning:

DOM selection and event handling in JavaScript
fetch() API with async/await
Handling API responses in JSON
Input validation
Error handling
Dynamic UI rendering with template literals
Basic Tailwind CSS integration
🚧 Current Limitations

The current version is intentionally simple, but there are a few limitations:

Only current weather is shown
No weather icon is displayed in the UI yet, even though the API icon code is available
Search works only by city name
API key is currently handled in frontend JavaScript
No forecast / hourly weather support
No geolocation / current location weather support
🌱 Future Improvements

Here are some good upgrades you can add next:

🌤 Add weather icons based on API response
📅 Add 5-day weather forecast
📍 Add current location weather using geolocation
🌡 Add toggle between Celsius / Fahrenheit
🌙 Add dark mode
⏱ Add loading spinner instead of plain loading text
📱 Improve mobile responsiveness further
🧭 Show sunrise / sunset / feels-like / pressure
🔍 Add recent search history
🔐 Move API key to a safer environment setup
📦 Dependencies

From the current project setup, the repo uses:

tailwindcss
@tailwindcss/cli
👨‍💻 Author

Utkarsh Nagar

GitHub: UtkarshNagar69
📄 License

This project is open source and available under the MIT License.

⭐ Support

If you found this project useful, consider giving it a star on GitHub.
