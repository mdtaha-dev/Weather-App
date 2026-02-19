const apiKey = 'b62aec1b17f5fc6d838e072ce4026870'
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

const searchBox = document.querySelector('.search input')
const searchButton = document.querySelector('.search button')

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data)

    document.querySelector('.city').innerHTML = data.name
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°c'
    document.querySelector('.humidMain').innerHTML = data.main.humidity + '%'
    document.querySelector('.speedMain').innerHTML = data.wind.speed + 'km /h'

}

searchButton.addEventListener("click", () => {
    checkWeather(searchBox.value)
})