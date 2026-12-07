function Clicked(event) {
  let element = event.target.closest("li");
  if (element) {
    let parent = element.parentElement;
    let index = Array.from(parent.children).indexOf(element);
    console.log("Parent Element is:",parent);
    console.log(index);
  }
}
