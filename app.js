
const API_KEY = "fdf7c6327d49d1bccc14756971196e99";

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const locationBtn =
document.getElementById("locationBtn");

const weatherCard =
document.getElementById("weatherCard");

const cityName =
document.getElementById("cityName");

const temperature =
document.getElementById("temperature");

const humidity =
document.getElementById("humidity");

const condition =
document.getElementById("condition");

const weatherIcon =
document.getElementById("weatherIcon");

const error =
document.getElementById("error");

const body =
document.getElementById("body");

/* Search */

searchBtn.addEventListener(
"click",
() => {

const city =
cityInput.value.trim();

if(city){

fetchWeatherByCity(city);

}

}
);

/* Enter Key */

cityInput.addEventListener(
"keypress",
(e)=>{

if(e.key==="Enter"){

searchBtn.click();

}

}
);

/* Fetch Weather */

async function fetchWeatherByCity(city){

try{

error.classList.add("hidden");

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

if(!response.ok){

throw new Error(
"City not found"
);

}

const data =
await response.json();

displayWeather(data);

}
catch(err){

weatherCard.classList.add(
"hidden"
);

error.textContent =
err.message;

error.classList.remove(
"hidden"
);

}
}

/* Display */

function displayWeather(data){

weatherCard.classList.remove(
"hidden"
);

cityName.textContent =
`${data.name}, ${data.sys.country}`;

temperature.textContent =
`${Math.round(data.main.temp)}°C`;

humidity.textContent =
`Humidity: ${data.main.humidity}%`;

condition.textContent =
data.weather[0].main;

updateWeatherIcon(
data.weather[0].main
);

changeBackground(
data.weather[0].main
);

}

/* Weather Icons */

function updateWeatherIcon(weather){

if(weather.includes("Clear")){

weatherIcon.textContent =
"☀️";

}
else if(weather.includes("Rain")){

weatherIcon.textContent =
"🌧️";

}
else if(weather.includes("Cloud")){

weatherIcon.textContent =
"☁️";

}
else if(weather.includes("Snow")){

weatherIcon.textContent =
"❄️";

}
else{

weatherIcon.textContent =
"🌤️";

}

}

/* Dynamic Background */

function changeBackground(weather){

if(weather.includes("Clear")){

body.className =
"min-h-screen bg-yellow-400 flex items-center justify-center p-4";

}
else if(weather.includes("Rain")){

body.className =
"min-h-screen bg-slate-700 flex items-center justify-center p-4";

}
else if(weather.includes("Cloud")){

body.className =
"min-h-screen bg-gray-400 flex items-center justify-center p-4";

}
else{

body.className =
"min-h-screen bg-blue-500 flex items-center justify-center p-4";

}

}

/* Current Location */

locationBtn.addEventListener(
"click",
()=>{

if(!navigator.geolocation){

alert(
"Geolocation not supported."
);

return;

}

navigator.geolocation.getCurrentPosition(
async(position)=>{

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
);

const data =
await response.json();

displayWeather(data);

}
);

}
);