navigator
  .getBattery()
  .then((battery) => {
    console.log(battery);
    console.log("Battery Level:", battery.level * 100);
    console.log("Battery Charging:", battery.charging ? "yes" : "No");
  })
  .catch((error) => {
    console.log("Error:", error);
  });

const gamepad = navigator.getGamepads();
console.log("Connected Gamepads:", gamepad);
