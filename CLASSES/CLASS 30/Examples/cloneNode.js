const  originalElement=document.getElementById("cont");

const clonedElement=originalElement.cloneNode(true);

originalElement.parentNode.insertBefore(clonedElement, originalElement.nextElementSibling)