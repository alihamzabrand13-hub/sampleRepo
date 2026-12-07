async function writeData(data) {
  try {
    await navigator.clipboard.writeText(data);
    console.log("Copy to Clipboard",data);
    
  } catch (error) {
    console.log("Failed to write to clipboard", error);
  }
}
async function readData() {
  try {
    let clipData = await navigator.clipboard.readText();
    console.log("Copied Data", clipData);
    return clipData; 
  } catch (error) {
    console.log("Failed to read from clipboard", error);
    return "error";
  }
}

document.getElementById("copy").addEventListener("click", () => {
  writeData("Welcome to SKILLS CAREER");
});

document.getElementById("paste").addEventListener("click", () => {
  readData().then((data) => {
    document.getElementById("content").innerText = data;
  });
});
