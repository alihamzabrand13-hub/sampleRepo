const Input = document.getElementById("Input");

Input.addEventListener("keydown", handleKeyDown);
function handleKeyDown(event) {
  console.log("Event type:", event.type);
  console.log("Pressed key:",event.key);
  console.log("Key code:", event.keyCode);
  console.log("Target element:", event.target);

  if (event.key === "ArroUp" || event.key === "ArrowDown") {
    event.preventDefault();
    console.log("Default behavior prevented for arrow keys");
  }
}
