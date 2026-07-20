
const apiKey = "a149a1cf5295b59f6254f458baf9089a";



const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

const city = document.getElementById("city").value.trim();

if(city==""){

alert("Please Enter City Name");

return;

}

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response=await fetch(url);

const data=await response.json();

if(data.cod!="200"){

alert("City Not Found");

return;

}

document.getElementById("weather").classList.remove("hide");

document.getElementById("cityName").innerHTML=data.name;

document.getElementById("temp").innerHTML=Math.round(data.main.temp)+"°C";

document.getElementById("condition").innerHTML=data.weather[0].main;

document.getElementById("humidity").innerHTML=data.main.humidity+"%";

document.getElementById("wind").innerHTML=data.wind.speed+" km/h";

document.getElementById("icon").src=
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

}

catch(error){

alert("Something Went Wrong");

}

}