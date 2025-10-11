/**
 * Test file for AI Review - Style and Best Practices
 * This file has code style issues and violations of best practices
 */

// 🔵 LOW: Missing types
export function calculateTotal(items) { // Missing parameter type
  let total = 0;
  
  // 🔵 LOW: Traditional for loop instead of for...of
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  
  return total; // Missing return type
}

// 🔵 LOW: Console.log in production code
export function processOrder(order: any) {
  console.log('Processing order:', order); // Debug statement
  console.log('Order ID:', order.id);
  console.log('Order total:', order.total);
  
  // 🔵 LOW: Magic numbers
  if (order.total > 1000) { // What does 1000 mean?
    return applyDiscount(order, 0.1); // What is 0.1?
  }
  
  return order;
}

// 🔵 LOW: Missing JSDoc
export function complexCalculation(a: number, b: number, c: number): number {
  return (a * b) / c + Math.sqrt(a + b);
}

// 🔵 LOW: Unused variable
export function getData() {
  const unusedVar = 'This is never used';
  const anotherUnused = 42;
  const data = fetchData();
  return data;
}

// 🔵 LOW: Inconsistent naming
export function Process_User_Data(UserName: string) { // PascalCase + underscores
  const user_id = 123; // snake_case
  const UserEmail = 'test@test.com'; // PascalCase
  return { user_id, UserEmail };
}

// 🔵 LOW: Dead code
export function processItems(items: any[]) {
  const filtered = items.filter(item => item.active);
  
  // This code is unreachable/unused
  if (false) {
    console.log('This never runs');
  }
  
  return filtered;
}

// 🔵 LOW: Long function with multiple responsibilities
export function doEverything(user: any, products: any[], orders: any[]) {
  // Validates user
  if (!user.email) return null;
  
  // Calculates totals
  let total = 0;
  for (let p of products) {
    total += p.price;
  }
  
  // Filters orders
  const userOrders = orders.filter(o => o.userId === user.id);
  
  // Sends email
  sendEmail(user.email, 'Your order', `Total: ${total}`);
  
  // Updates database
  saveToDatabase(user, total, userOrders);
  
  // Returns result
  return { user, total, orders: userOrders };
}

// 🔵 LOW: Using var instead of const/let
export function oldStyleCode() {
  var x = 10; // Should use const or let
  var y = 20;
  return x + y;
}

// 🔵 LOW: Missing error messages in throws
export function validateInput(input: string) {
  if (!input) {
    throw new Error(); // Empty error message
  }
  if (input.length < 3) {
    throw new Error(); // Empty error message
  }
  return true;
}

// 🔵 LOW: Commented out code
export function activeFunction() {
  const result = doSomething();
  // const oldResult = doOldThing();
  // return oldResult;
  return result;
}

// Mock functions
function fetchData() {
  return { id: 1, name: 'Test' };
}

function applyDiscount(order: any, discount: number) {
  return { ...order, total: order.total * (1 - discount) };
}

function sendEmail(to: string, subject: string, body: string) {
  console.log('Sending email to:', to);
}

function saveToDatabase(...args: any[]) {
  console.log('Saving to database');
}

function doSomething() {
  return 'result';
}
