# Weather App

* Link: https://nehalafsar.github.io/Weather-App/

This is a simple, modern weather application that allows users to check the current weather conditions for any city. The app is built using HTML, CSS, and JavaScript, and it fetches real-time weather data from the **OpenWeatherMap API**.

## Features

* **Current Weather Data**: Get the temperature, condition, and an icon representing the current weather.
* **Search Functionality**: Easily search for weather in any city worldwide.
* **Responsive Design**: The app is designed to work seamlessly on both desktop and mobile devices.
* **Loading and Error Handling**: The app provides a loading indicator and displays helpful error messages if a city is not found or if there's an API issue.

## Technologies Used

* **HTML**: For the structure of the web page.
* **CSS**: For styling the user interface.
* **JavaScript (ES6+)**: To handle user interaction, make API calls, and dynamically update the content.
* **OpenWeatherMap API**: The data source for all weather information.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You will need a web browser and a code editor.

### Installation

1.  **Clone the repository** (if you're using Git):
    ```bash
    git clone <repository-url>
    ```
2.  **Download the files**: If you're not using Git, you can download the project files directly.
3.  **Obtain an API Key**:
    * Go to the [OpenWeatherMap website](https://openweathermap.org/api).
    * Sign up for a free account.
    * Once you're logged in, navigate to the **API keys** tab to find your key.

4.  **Configure the API Key**:
    * Open the `script.js` file.
    * Find the line that says `const API_KEY = 'da06cb560539c44265f3b751c6d9f489';`.
    * Replace `'da06cb560539c44265f3b751c6d9f489'` with your actual OpenWeatherMap API key.

### Running the Application

Simply open the `index.html` file in your web browser. There's no need for a local server since all the code runs on the client side.

## Code Overview

* `index.html`: The main HTML file containing the app's structure, including the input field, button, and weather display sections.
* `style.css`: The CSS file responsible for the app's styling, layout, and responsive design.
* `script.js`: The JavaScript file that handles the core logic. It listens for user input, fetches data from the OpenWeatherMap API, and updates the DOM with the received weather information.

The `script.js` file includes a `getWeatherData()` function that is an `async` function. This function uses `fetch()` to make an API call and `await` the response, which helps handle asynchronous operations cleanly.
