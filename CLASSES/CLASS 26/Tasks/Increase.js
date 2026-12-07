let Books = [3, 5, 2, 7, 6];
function Ceckkin(copies) {
  Books[copies]++;
  console.log("Books Increases: " + Books[copies]);
}
function Ceckout(copies) {
  if (Books[copies] > 0) {
    Books[copies]--;
    console.log("Books Decreases: " + Books[copies]);
  }
  else{
    console.log("Book",copies,"is out off Stock: ");
  }
}
function Disply() {
  console.log(Books);
}
Disply();
Ceckkin(4);
Ceckout(1);
Disply();