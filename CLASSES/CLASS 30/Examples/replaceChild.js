const parent = document.getElementById("cont");
const existingChild = parent.children[1];

const newChild = document.createElement("div");
newChild.textContent = "New Child";

parent.replaceChild(newChild, existingChild);
