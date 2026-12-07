function Remove() {
  const elemnt = document.getElementById("cont");
elemnt.removeChild(elemnt.lastChild);

}

function Reaplace(){


const parent = document.getElementById("cont");
const existingChild = parent.children[1];

const newChild = document.createElement("div");
newChild.textContent = "Banana";

parent.replaceChild(newChild, existingChild);
}