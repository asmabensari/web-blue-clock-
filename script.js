function updateClock() {
  // 1. get current time
  //    let now = new Date();

  // 2. extract hours, minutes, seconds

  // 3. convert each into a rotation angle in degrees

  // 4. select each hand element and apply the rotation
  //    via element.style.transform
}

// call it once immediately so the clock doesn't start blank
updateClock();

// then call it every second
setInterval(updateClock, 1000);