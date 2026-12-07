function Leapyear(year) {
   
    {
        if (year % 4==0 || year % 400==0) {
            console.log(year, "is a Leap yaer:");
        }
        else {
            console.log(year, "is not a Leap yaer:");

        }
    }
}
 let year = parseInt(prompt("Enter the yaer: "));
Leapyear((year));