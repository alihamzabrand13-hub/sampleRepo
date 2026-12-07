function Multiply() {
    for (let i = 1; i <= 5; i++) {
        let num = prompt("Enter the Number" + i + ":");
        var res = num;
        res*=num
        
    }
    console.log("The Multiplication of 5 Numbers is: " + res)
}
Multiply();