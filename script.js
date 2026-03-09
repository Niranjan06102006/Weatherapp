async function searchCity(){

const city = document.getElementById("cityInput").value;

const apiKey = "6ff14eda5ab611f0634174a4fd669f88";

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

const data = await response.json();

console.log(data);

if(data.cod != 200){
weatherResult.innerHTML = "City not found";
return;
}

weatherResult.innerHTML = `
<h3>${data.name}</h3>
<p>Temperature : ${data.main.temp} °C</p>
<p>Weather : ${data.weather[0].description}</p>
<p>Humidity : ${data.main.humidity}%</p>
<p>Wind : ${data.wind.speed} m/s</p>
`;

}
