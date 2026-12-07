document.getElementById("parent").addEventListener("click", (event) => {
  console.log("parent clicked");
});
document.getElementById("child").addEventListener ("click", event => {
    event.stopPropagation();
  console.log("child clicked");
});
