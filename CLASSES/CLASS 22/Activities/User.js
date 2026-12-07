number = 1
let usernum=parseInt(prompt("Enter Your number: "));
let limnum=parseInt(prompt("Enter Your Limit number: "));
for (let i = 0; i < usernum; i++) {
    data = "";
    for (let j = 1; j <= limnum; j++) {
        data = data + "\t" + number;
        number++;
    }
    console.log(data, " ");
}