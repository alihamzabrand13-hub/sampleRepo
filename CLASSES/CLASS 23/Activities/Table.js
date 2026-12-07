function Table() {
    var num = parseInt(prompt("Enter the Number to Print Table: "));
    PriTable((num));

}

Table();

function PriTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(num+ "\t*\t", i, "\t=", num * i);
    }
}
