const shoppingCart = [
  { name: "Laptop Stand", price: 25, quantity: 2 },
  { name: "Wireless Mouse", price: 18, quantity: 1 },
  { name: "USB-C Cable", price: 9.5, quantity: 3 }
];

const names = shoppingCart.map(item => item.name);
console.log(names);

const carts = shoppingCart.map(item => item.price * item.quantity);
const nameCart = shoppingCart.map(item => `${item.name} priced at ${item.price  * item.quantity}`);
console.log(nameCart);


const quantities = shoppingCart.filter( val => val.quantity > 1);
console.log(quantities);


const name_quantity = shoppingCart.filter( val => val.price < 20).map(item => `${item.name}  ${item.price}`);
console.log(name_quantity);

const emptyCart = [];
console.log(emptyCart);

console.log(shoppingCart);