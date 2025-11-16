🌦️ Weather App README
This is a simple, card-based weather application that displays the current weather for a searched city. It uses the OpenWeatherMap API to fetch real-time data.

✨ Key Features
Real-Time Data: Fetches current temperature, humidity, and wind speed.

City Search: Allows users to search for any city.

Dynamic Icons: The main weather icon changes based on the weather conditions (e.g., Clear, Clouds, Rain, Snow, Mist).

Responsive Design: The card layout is centered and scales well on different screen sizes.

Error Handling: Provides an alert if the city is not found or an API error occurs.

Default City: Automatically loads the weather for "Bangalore" on startup.

🛠️ How It Works
HTML (index.html): Provides the basic structure, including the search input, button, and all the elements for displaying weather data (temperature, city, humidity, wind).

CSS (style.css): Styles the application, creating the centered card with a linear-gradient background. It uses Flexbox for layout and positions the background image.

JavaScript (script.js):

Adds event listeners to the search button (click) and the input field (Enter key).

The checkWeather function (using async/await) is the core of the app.

It constructs the API URL with the city name, units (metric), and your API key.

It uses the fetch API to make a request to OpenWeatherMap.

When the data is returned, it parses the JSON and updates the innerText of the corresponding HTML elements.

It converts wind speed from m/s (API default) to km/h (data.wind.speed * 3.6).

A switch statement checks the data.weather[0].main property to select and display the correct weather icon from the /images folder.

A try...catch block handles potential errors, such as invalid city names or network issues, by showing an alert.

📂 Project Structure
For the project to work, you must have the specified images folder with all the necessary icons.

Weather_App/
├── index.html          # The main HTML structure
├── style.css           # All styles for the app
├── script.js           # JavaScript logic and API calls
├── images/
│   ├── background image.png
│   ├── clear.png
│   ├── clouds.png
│   ├── drizzle.png
│   ├── humidity.png
│   ├── mist.png
│   ├── rain.png
│   ├── search.png
│   ├── snow.png
│   └── wind.png
└── README.md           # This file
🔧 Setup and Configuration
This project requires a personal API key from OpenWeatherMap to function.

Get an API Key:

Go to https://openweathermap.org/api.

Sign up for a free account.

Navigate to your API keys section and get your key (the "Current Weather Data" API is free).

Update script.js:

Open the script.js file.

Find this line at the top:

JavaScript

const apiKey = 'a1f29219eba3d59aed59354fa3bbc7ae'.trim(); 
Replace the string 'a1f29219eba3d59aed59354fa3bbc7ae' with your own personal API key.

Run the App:

After adding your API key and ensuring all the images are in the correct folder, simply open the index.html file in your web browser.

🚀 Potential Improvements
5-Day Forecast: Expand the app to fetch and display the 5-day forecast.

Geolocation: Add a feature to get the user's current location and show their local weather automatically.

Save Last City: Use localStorage to save the user's last searched city and load it on startup.

Better Error UI: Instead of an alert(), show the error message gracefully within the app's UI.