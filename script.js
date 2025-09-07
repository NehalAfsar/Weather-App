 // IMPORTANT: Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key.
        // You can get one from: https://openweathermap.org/api
        const API_KEY = 'da06cb560539c44265f3b751c6d9f489'; // <-- Replace this!
        const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

        const cityInput = document.getElementById('cityInput');
        const getWeatherBtn = document.getElementById('getWeatherBtn');
        const weatherResult = document.getElementById('weatherResult');
        const cityNameElement = document.getElementById('cityName');
        const weatherIconElement = document.getElementById('weatherIcon');
        const temperatureElement = document.getElementById('temperature');
        const conditionElement = document.getElementById('condition');
        const messageElement = document.getElementById('message');
        const loadingElement = document.getElementById('loading');

        // Function to display messages (errors, info)
        function displayMessage(msg, isError = true) {
            messageElement.textContent = msg;
            messageElement.classList.remove('hidden');
            if (isError) {
                messageElement.style.color = '#ef4444'; // Red for errors
            } else {
                messageElement.style.color = '#22c55e'; // Green for success/info
            }
            weatherResult.classList.add('hidden'); // Hide weather display on message
        }

        // Function to hide messages
        function hideMessage() {
            messageElement.classList.add('hidden');
            messageElement.textContent = '';
        }

        // Function to show/hide loading indicator
        function showLoading(show) {
            if (show) {
                loadingElement.classList.remove('hidden');
                weatherResult.classList.add('hidden');
                hideMessage();
            } else {
                loadingElement.classList.add('hidden');
            }
        }

        // Function to fetch weather data
        async function getWeatherData(city) {
            if (!API_KEY || API_KEY === 'YOUR_API_KEY') {
                displayMessage("Please replace 'YOUR_API_KEY' in the JavaScript code with your actual OpenWeatherMap API key.");
                return;
            }

            showLoading(true);
            try {
                // Construct the API URL with city and API key
                const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`; // units=metric for Celsius

                const response = await fetch(url);

                // Check if the response is OK (status code 200)
                if (!response.ok) {
                    // If not OK, throw an error with the status text
                    const errorData = await response.json();
                    throw new Error(errorData.message || 'City not found or API error.');
                }

                const data = await response.json();
                console.log(data); // Log the full data for debugging

                // Extract relevant data
                const cityName = data.name;
                const temperature = Math.round(data.main.temp); // Round to nearest integer
                const condition = data.weather[0].description;
                const iconCode = data.weather[0].icon; // e.g., "01d", "04n"

                // Construct the icon URL
                const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;

                // Update the DOM
                cityNameElement.textContent = cityName;
                temperatureElement.textContent = `${temperature}°C`;
                conditionElement.textContent = condition.charAt(0).toUpperCase() + condition.slice(1); // Capitalize first letter
                weatherIconElement.src = iconUrl;
                weatherIconElement.alt = condition;

                weatherResult.classList.remove('hidden'); // Show the weather display
                hideMessage(); // Hide any previous messages

            } catch (error) {
                console.error("Error fetching weather data:", error);
                displayMessage(`Error: ${error.message}`);
                weatherResult.classList.add('hidden'); // Ensure weather display is hidden
            } finally {
                showLoading(false); // Hide loading indicator regardless of success or failure
            }
        }

        // Event listener for the button click
        getWeatherBtn.addEventListener('click', () => {
            const city = cityInput.value.trim(); // Get city name and remove leading/trailing spaces
            if (city) {
                getWeatherData(city);
            } else {
                displayMessage("Please enter a city name.");
            }
        });

        // Optional: Allow pressing Enter key to search
        cityInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                getWeatherBtn.click(); // Simulate a click on the button
            }
        });

        // Initial message to guide the user
        window.onload = () => {
            displayMessage("Enter a city name and click 'Get Weather' to see the current weather.", false);
        };