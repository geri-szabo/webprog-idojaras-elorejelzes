fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=sunrise,sunset,temperature_2m_max&hourly=temperature_2m&timezone=Europe%2FBerlin&forecast_days=1")
  .then(resp => resp.json())
  .then(data => {
    document.getElementById("mai-datum").textContent = data.daily.time;
    document.getElementById("napkelte").textContent = data.daily.sunrise[0].slice(-5);
    document.getElementById("napnyugta").textContent = data.daily.sunset[0].slice(-5);
    document.getElementById("max-homerseklet").textContent = data.daily.temperature_2m_max[0] + "°C"
  });