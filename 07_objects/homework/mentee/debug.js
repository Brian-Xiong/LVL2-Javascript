// ============================================================
// 🐛  OBJECTS — HOMEWORK  |  DEBUG TASKS
// ============================================================
// Fix the bug in each snippet.
// Explain what was wrong as a comment. Then fix it.
// ============================================================


// ----------------------------------------------------------
// 🟢 DEBUG 1 — Easy
// ----------------------------------------------------------
// This should log the product's category but logs undefined.

const product = {
  name:     "Laptop",
  price:    999,
  category: "Electronics",
  stock:    10
};

console.log(product.Category);

// What's wrong ↓
// the property name is case sensitive.  Therefore in line 21, product.Category does not exist

// Your fix ↓
// in line 21, change product.Category to product.category


// ----------------------------------------------------------
// 🟡 DEBUG 2 — Medium
// ----------------------------------------------------------
// This loop should log each product's name and price.
// It logs "undefined undefined" for every product. Why?

const inventory = [
  { Name: "Shirt",  Price: 29.99 },
  { Name: "Jeans",  Price: 59.99 },
  { Name: "Jacket", Price: 89.99 }
];

for (let i = 0; i < inventory.length; i++) {
  console.log(inventory[i].name + " — $" + inventory[i].price);
}

// What's wrong ↓
// the property name is case sensitive.  Therefore in line 43, inventory[i].name and inventory[i].price do not exist

// Your fix ↓
// in line 43, change inventory[i].name to inventory[i].Name and inventory[i].price to inventory[i].Price


// ----------------------------------------------------------
// 🔴 DEBUG 3 — Hard
// ----------------------------------------------------------
// This should calculate the total value of all products
// (price × stock) and log it. It logs NaN. There are TWO bugs.

const products = [
  { name: "Phone",   price: 699, stock: 15 },
  { name: "Tablet",  price: 499, stock: 8  },
  { name: "Monitor", price: 329, stock: 12 }
];

let totalValue = 0;

for (let i = 0; i <= products.length; i++) {
  totalValue += products[i].price * products.stock;
}

console.log("Total value: $" + totalValue);

// Bug 1 ↓
// the for loop should be < instead of <= in line 63, because the index will go out of bounds and products[i] will be undefined on the last iteration

// Bug 2 ↓
// in line 64, products.stock should be products[i].stock because we want to access the stock of the current product in the loop

// Your fix ↓
// in line 63, change i <= products.length to i < products.length
// in line 64, change products.stock to products[i].stock