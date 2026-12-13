var cityImages = {
  istanbul: "img/istanbul.jpg",
  ankara: "img/ankara.jpg",
  izmir: "img/izmir.jpg",
  antalya: "img/antalya.jpg"
};

function setCardsBackground(cityName) {
  var img = cityImages[cityName.toLowerCase()] || "img/istanbul.jpg";
  var cards = document.querySelectorAll(".weather-card");

  for (var i = 0; i < cards.length; i++) {
    cards[i].style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url("${img}")`;
    cards[i].style.backgroundSize = "cover";
    cards[i].style.backgroundPosition = "center";
  }
}

var rowBody = document.getElementById("rowBody");


// current
async function get(city) {

  const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=070af362a1ae40389e7204353262811&q=${city}&aqi=no`);
  const data = await response.json();

  var today = new Date(data.location.localtime.split(" ")[0]).toLocaleDateString("en-US", { weekday: "long" });
  document.querySelector("#dayName").innerHTML = today;

  document.querySelector("#city").innerHTML = data.location.name;
  document.querySelector("#localtime").innerHTML = data.location.localtime;
  document.querySelector("#icon").src = "https:" + data.current.condition.icon;
  document.querySelector("#temp").innerHTML = data.current.temp_c + "°C";
  document.querySelector("#condition").innerHTML = data.current.condition.text;
  document.querySelector("#humidity").innerHTML = data.current.humidity + "%";
  document.querySelector("#wind").innerHTML = data.current.wind_kph + " km/h " + data.current.wind_dir;
}

get("istanbul");

// second-third
async function getDays(city) {
  const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=070af362a1ae40389e7204353262811&q=${city}&days=3&aqi=no&alerts=no`);
  const data = await response.json();

  var box = '';
for (var i = 1; i < data.forecast.forecastday.length; i++) {
  var dayName = new Date(data.forecast.forecastday[i].date).toLocaleDateString("en-US", { weekday: "long" });
  box += `<div class="col-6">
    <div class="card weather-card text-center h-80">
      <div class="card-body">
      <h1 class="card-title">${dayName}</h1>
     <h4>${data.forecast.forecastday[i].date}</h4>
  <img class="mx-auto d-block" src="https:${data.forecast.forecastday[i].day.condition.icon}" alt="${data.forecast.forecastday[i].day.condition.text}">
 <p class="card-text fw-semibold fs-lg">${data.forecast.forecastday[i].day.avgtemp_c}°C</p>
  <p class="card-text fw-bold fs-lg">${data.forecast.forecastday[i].day.condition.text}</p>
<div class="d-flex justify-content-between">
  <span class="fw-bolder fs-lg">Humidity : ${data.forecast.forecastday[i].day.avghumidity}%</span>
  <span class="fw-bolder fs-lg">Wind : ${data.forecast.forecastday[i].day.maxwind_kph} km/h</span>
</div>
       </div>
    </div>
  </div>`;
}

rowBody.innerHTML = box;
setCardsBackground(data.location.name);
console.log(data.forecast.forecastday);

}

getDays("istanbul")



// search
async function getsearch(search) {

  const response = await fetch(`https://api.weatherapi.com/v1/search.json?key=070af362a1ae40389e7204353262811&q=${search}`);
  
  const data = await response.json();

  var found = false;

  for (var i = 0; i < data.length; i++) {
    if (data[i].country === "Turkey") {
      get(data[i].name);
      getDays(data[i].name);
      found = true;
      break;
    }
  }

  if (!found) {
    alert("Please search for a city in Turkey");
  }

  console.log(data);
}



document.getElementById("searchForm").addEventListener("submit", function (e) {
  e.preventDefault();
  getsearch(document.getElementById("searchInput").value);
});






// http://api.weatherapi.com/v1/current.json?key=070af362a1ae40389e7204353262811&q=Istanbul&aqi=no

// http://api.weatherapi.com/v1/forecast.json?key=070af362a1ae40389e7204353262811&q=istanbul&days=3&aqi=no&alerts=no

// http://api.weatherapi.com/v1/search.json?key=070af362a1ae40389e7204353262811&q=istanbul
