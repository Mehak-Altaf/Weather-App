// API KEY
const apiKey = "17d4e47e87c2ccc03a257059711dbd73";

const ui = {
  cityInput: document.getElementById("cityInput"),
  searchBtn: document.getElementById("searchBtn"),
  resultArea: document.getElementById("resultArea"),
  lastUpdated: document.getElementById("lastUpdated"),
  welcome: document.getElementById("welcome")
};

function timeFromUnix(ts, tzOffset = 0) {
  const date = new Date((ts + tzOffset) * 1000);
  return date.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
}

async function fetchWeather(city){
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  if(!res.ok) throw res;
  return res.json();
}

function renderWeather(data){
  ui.welcome?.remove();
  const html = `
    <div class="card">
      <div class="left">
        <img class="icon" src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        <div class="temp">${Math.round(data.main.temp)}°C</div>
        <div class="desc">${data.weather[0].description}</div>
      </div>
      <div class="right">
        <div class="info-row"><div class="label">Feels like</div><div class="value">${Math.round(data.main.feels_like)}°C</div></div>
        <div class="info-row"><div class="label">Humidity</div><div class="value">${data.main.humidity}%</div></div>
        <div class="info-row"><div class="label">Wind</div><div class="value">${(data.wind.speed).toFixed(1)} m/s</div></div>
        <div class="info-row"><div class="label">Pressure</div><div class="value">${data.main.pressure} hPa</div></div>
      </div>
    </div>
  `;
  ui.resultArea.innerHTML = html;
  ui.lastUpdated.textContent = `Updated ${new Date().toLocaleTimeString()}`;
}

function renderLoading(){
  ui.resultArea.innerHTML = `<div class="card" style="justify-content:center"><div class="loader"></div></div>`;
}

function renderError(msg){
  ui.resultArea.innerHTML = `<div class="card" style="justify-content:center"><div style="color:#ffd6d6;font-weight:700">${msg}</div></div>`;
}

async function doSearch(){
  const city = ui.cityInput.value.trim();
  if(!city){
    ui.cityInput.focus();
    return;
  }
  renderLoading();
  try{
    const data = await fetchWeather(city);
    renderWeather(data);
  }catch(err){
    if(err instanceof Response){
      const body = await err.json();
      renderError(body.message || "API Error");
    } else {
      renderError("Network error");
    }
  }
}

ui.searchBtn.addEventListener("click", doSearch);
ui.cityInput.addEventListener("keydown", e=>{ if(e.key==="Enter") doSearch(); });

ui.cityInput.value = "Karachi";
