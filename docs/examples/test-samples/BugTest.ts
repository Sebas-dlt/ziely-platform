/**
 * Test file for AI Review - Logic Bugs
 * This file contains various logic errors and bugs
 */

// 🟠 HIGH: Potential null pointer exception
export function getUserName(user: any) {
  return user.profile.name; // No null check on user or profile
}

// 🟠 HIGH: Potential undefined access
export function getFirstElement<T>(arr: T[]): T {
  return arr[0]; // What if array is empty?
}

// 🟠 HIGH: Off-by-one error
export function getLastItems<T>(arr: T[], count: number): T[] {
  return arr.slice(arr.length - count, arr.length + 1); // Wrong end index
}

// 🟠 HIGH: Race condition
let counter = 0;

export async function incrementCounter() {
  const current = counter;
  await new Promise(resolve => setTimeout(resolve, 100));
  counter = current + 1; // Lost updates in concurrent calls
}

// 🟡 MEDIUM: Infinite loop potential
export function findValue(arr: number[], target: number): number {
  let i = 0;
  while (arr[i] !== target) { // No bounds check - will loop forever if not found
    i++;
  }
  return i;
}

// 🟡 MEDIUM: Wrong comparison type
export function checkAge(age: string): string {
  if (age > '18') { // Comparing strings lexicographically, not numerically
    return 'Adult';
  }
  return 'Minor';
}

// 🟡 MEDIUM: Incorrect array modification during iteration
export function removeNegatives(numbers: number[]): number[] {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < 0) {
      numbers.splice(i, 1); // Modifying array while iterating - will skip elements
    }
  }
  return numbers;
}

// 🟠 HIGH: Memory leak with closure
export function createHandler() {
  const largeData = new Array(1000000).fill('data');
  
  return function() {
    console.log('Handler called');
    // largeData is captured in closure but never used
  };
}

// 🟡 MEDIUM: Missing await
export function fetchUserData(id: number) {
  const promise = fetch(`/api/users/${id}`); // Missing await - returns Promise, not data
  return promise.json(); // This won't work as expected
}

// 🟡 MEDIUM: Floating point comparison
export function areEqual(a: number, b: number): boolean {
  return a === b; // Dangerous for floating point: 0.1 + 0.2 === 0.3 is false
}

// 🟠 HIGH: Division by zero not handled
export function calculateAverage(numbers: number[]): number {
  const sum = numbers.reduce((a, b) => a + b, 0);
  return sum / numbers.length; // Will return Infinity if array is empty
}

// 🟡 MEDIUM: Incorrect error handling
export async function getData(): Promise<any> {
  try {
    const response = await fetch('/api/data');
    return response.json();
  } catch (error) {
    console.log('Error:', error);
    // Returns undefined instead of handling error properly
  }
}

// 🟠 HIGH: Resource not closed
export function processFile(filename: string) {
  const file = openFile(filename);
  const content = readFile(file);
  // File is never closed!
  return content;
}

// 🟡 MEDIUM: Incorrect boolean logic
export function canAccess(user: any): boolean {
  // Intended: user must be active AND (admin OR premium)
  // Actual: user must be (active AND admin) OR premium
  return user.isActive && user.isAdmin || user.isPremium;
}

// 🟡 MEDIUM: Mutation of input parameter
export function sortItems(items: any[]): any[] {
  return items.sort(); // Mutates original array
}

// 🔵 LOW: Unreachable code
export function checkValue(val: number): string {
  if (val > 0) {
    return 'positive';
  } else {
    return 'negative or zero';
  }
  console.log('This line is unreachable'); // Dead code
}

// Mock functions
function openFile(filename: string): any {
  return { name: filename };
}

function readFile(file: any): string {
  return 'file content';
}
