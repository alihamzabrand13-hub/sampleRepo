fetch("https://catfact.ninja/fact")
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.error("There was a problem with the fetch operation:", error);
  });
