// src/test-file.ts
const API_KEY = "hardcoded-secret-key"; // Security issues

function calculateTotal(items) { // Missing type annotations
  let total = 0;
  for(let i = 0; i < items.length; i++) { // Usar for...of sería mejor
    total += items[i].price;
  }
  console.log("Total:", total); // Debug statement
  return total;
}