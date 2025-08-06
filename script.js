function updateClock() {
  const now = new Date();

  const second = now.getSeconds();
  const minute = now.getMinutes();
  const hour = now.getHours();

  const secondDeg = second * 6; // 360 / 60
  const minuteDeg = minute * 6 + second * 0.1; // 6 deg per min + adjust with seconds
  const hourDeg = (hour % 12) * 30 + minute * 0.5; // 30 deg per hour + adjust with mins

  document.getElementById("second").style.transform = `rotate(${secondDeg}deg)`;
  document.getElementById("minute").style.transform = `rotate(${minuteDeg}deg)`;
  document.getElementById("hour").style.transform = `rotate(${hourDeg}deg)`;

  const digitalClock = document.getElementById("digital-clock");
  digitalClock.textContent = now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock(); // Run once at start
