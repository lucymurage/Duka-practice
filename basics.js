// Variables
const shopName = "Duka Online";
let price = 500;

// Object (this is how we represent a product or user)
const product = {
  name: "Sugar 1kg",
  price: 180,
  inStock: true,
};

// Array (a list)
const products = [
  { name: "Sugar", price: 180 },
  { name: "Rice", price: 220 },
];

// Function
function addTax(amount) {
  return amount * 1.16;
}

// Arrow function (shorter style, used a lot in back ends)
const double = (n) => n * 2;

console.log(shopName, product.name, addTax(100));

// Looping through a list
products.forEach((p) => console.log(p.name, p.price));