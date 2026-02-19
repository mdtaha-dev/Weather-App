const apiKey = ''
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

const searchBox = document.querySelector('.search input')
const searchButton = document.querySelector('.search button')
const icon = document.querySelector('.icon i');

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data)

    document.querySelector('.city').innerHTML = data.name
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°c'
    document.querySelector('.humidMain').innerHTML = data.main.humidity + '%'
    document.querySelector('.speedMain').innerHTML = data.wind.speed + 'km /h'


const weatherMain = data.weather[0].main;

if (weatherMain === "Clouds") {
    icon.className = "fa fa-cloud";
}
else if (weatherMain === "Clear") {
    icon.className = "fa fa-sun-o";
}
else if (weatherMain === "Rain") {
    icon.className = "fa fa-umbrella";
}
else if (weatherMain === "Drizzle") {
    icon.className = "fa fa-umbrella";
}
else if (weatherMain === "Mist") {
    icon.className = "fa fa-cloud";
}
else if (weatherMain === "Snow") {
    icon.className = "fa fa-snowflake-o";
}
else {
    icon.className = "fa fa-cloud";
}

}

searchButton.addEventListener("click", () => {
    checkWeather(searchBox.value)
})