let numb = [];
function Even() {
  for (let i = 1; i <= 10; i++) {
    let num = parseInt(prompt("Entet the Number :" + i + ""));
    numb.push(num);
  }
  console.log(numb);
  let even = numb.some((num) => num % 2 == 0);
  console.log("Contains Even: ", even);
}
Even();
