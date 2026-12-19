// Grab each hand ONCE, outside the function (no need to search the page every second)
const hourHand = document.querySelector('.hour-hand');
const minuteHand = document.querySelector('.minute-hand');
const secondHand = document.querySelector('.second-hand');

function updateClock() {
  // 1. Read the current time
  const now = new Date();
  const hours = now.getHours() % 12; // % 12 turns 13:00 into 1, like a 12h clock
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // 2. Convert time into angles
  const secondDeg = seconds * 6;                 // 360 / 60
  const minuteDeg = minutes * 6 + seconds * 0.1; // + small drift from seconds
  const hourDeg = hours * 30 + minutes * 0.5;    // 360 / 12, + drift from minutes

  // 3. Apply the angles to the hands
  secondHand.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
}

// Run once immediately so the clock doesn't wait 1 second to appear
updateClock();

// Then run every 1000 ms
setInterval(updateClock, 1000);