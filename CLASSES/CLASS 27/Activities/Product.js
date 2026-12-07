let products = [];
for (let i = 1; i <= 3; i++) {
  let price = parseInt(prompt("Enter the price of Product: " + i + " "));
  let sold = parseInt(prompt("Enter the Sold Quantity: " + i + " "));
  products.push({ price: price, sold: sold });
}
console.log(products);
let revenue = products.reduce((total, prodct) => {
  return total + prodct.price * prodct.sold;
}, 0);
let expensive = products.reduce((max, prodct) => {
  if (prodct.price > max.price) {
    return prodct;
  } else {
    return max;
  }
});
console.log("Total Revenue:", revenue);
console.log("Most Expensive Product:", expensive);
