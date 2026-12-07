function Raisepower() {
    let raise = parseInt(prompt("Enter the Base of Number:"));
    let base = parseInt(prompt("Enter the Pwer of Number:"));
    let resul = Math.pow(raise, base);
    console.log("The Raiseto Power of Number is: " + resul);
}
Raisepower();