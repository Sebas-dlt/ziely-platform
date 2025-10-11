/**
 * Test file for AI Review - Security Issues
 * This file intentionally contains security vulnerabilities for testing purposes
 * ⚠️ DO NOT USE IN PRODUCTION
 */

// 🔴 CRITICAL: Hardcoded credentials
const API_KEY = "sk-1234567890abcdef";
const DB_PASSWORD = "admin123";
const SECRET_TOKEN = "my-secret-token-here";
const AWS_SECRET = "AKIAIOSFODNN7EXAMPLE";

// 🔴 CRITICAL: SQL Injection vulnerability
export function getUserData(username: string) {
  const query = `SELECT * FROM users WHERE username = '${username}'`;
  // Direct string interpolation in SQL query - vulnerable to SQL injection
  return executeQuery(query);
}

// 🔴 CRITICAL: eval() usage
export function processUserInput(data: any) {
  // No validation or sanitization
  return eval(data.code); // Extremely dangerous - allows arbitrary code execution
}

// 🟠 HIGH: Sensitive data in localStorage
export function saveUserCredentials(email: string, password: string) {
  localStorage.setItem('user_email', email);
  localStorage.setItem('user_password', password); // Storing password in plain text!
  localStorage.setItem('session_token', generateToken(email, password));
}

// 🟠 HIGH: No CSRF protection
export function submitForm(formData: any) {
  return fetch('/api/submit', {
    method: 'POST',
    body: JSON.stringify(formData)
    // Missing CSRF token
  });
}

// 🟠 HIGH: XSS vulnerability
export function displayUserContent(content: string) {
  document.getElementById('output')!.innerHTML = content; // Dangerous! Should use textContent
}

// 🟡 MEDIUM: Weak password validation
export function isValidPassword(password: string): boolean {
  return password.length >= 6; // Too weak! No complexity requirements
}

// 🟡 MEDIUM: Insecure random number generation
export function generateSessionId(): string {
  return Math.random().toString(36); // Not cryptographically secure
}

// Mock functions
function executeQuery(query: string): any[] {
  console.log('Executing query:', query);
  return [];
}

function generateToken(email: string, password: string): string {
  return btoa(email + ':' + password); // Base64 is not encryption!
}
