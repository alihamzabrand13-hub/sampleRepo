const parent = document.getElementById("cont");

let newParag = document.createElement("p");
newParag.textContent = "Evelate your SKIILS";
newParag.className = "success";

const referenceChild = parent.children[1];
parent.insertBefore(newParag, referenceChild);
