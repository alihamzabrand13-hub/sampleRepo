document.getElementById("button").addEventListener("click", () => {
  const number = parseInt(document.getElementById("numInp").value);
  const worker = new Worker("Worker.js");
  worker.onmessage = (event) => {
    document.getElementById("result").innerHTML = event.data;
  };
  worker.postMessage(number);
});
