/**
 * Test file for AI Review - Good Code Example
 * This file demonstrates best practices and should receive a high score
 */

/**
 * User interface representing a system user
 */
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  isActive: boolean;
}

/**
 * Generic API response wrapper
 */
interface ApiResponse<T> {
  data: T | null;
  error?: string;
  timestamp: number;
}

/**
 * Configuration constants for business logic
 */
const DISCOUNT_THRESHOLD = 1000;
const STANDARD_DISCOUNT_RATE = 0.1;
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000;

/**
 * Fetches user data from the API with proper error handling
 * @param userId - The unique identifier of the user
 * @returns Promise with user data or error
 * @throws {Error} If the user ID is invalid
 */
export async function fetchUser(userId: number): Promise<ApiResponse<User>> {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error('Invalid user ID');
  }

  try {
    const response = await fetch(`/api/users/${userId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    return { 
      data, 
      timestamp: Date.now() 
    };
  } catch (error) {
    console.error('Error fetching user:', error);
    
    return { 
      data: null,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: Date.now()
    };
  }
}

/**
 * Validates user permissions against required role
 * @param user - User object to check (can be null)
 * @param requiredRole - Minimum role required
 * @returns true if user has sufficient permissions
 */
export function hasPermission(
  user: User | null, 
  requiredRole: User['role']
): boolean {
  if (!user || !user.isActive) {
    return false;
  }
  
  const roleHierarchy: Record<User['role'], number> = {
    guest: 1,
    user: 2,
    admin: 3
  };
  
  const userLevel = roleHierarchy[user.role];
  const requiredLevel = roleHierarchy[requiredRole];
  
  return userLevel >= requiredLevel;
}

/**
 * Efficiently finds duplicate values in an array
 * Time complexity: O(n)
 * Space complexity: O(n)
 * @param arr - Array to search for duplicates
 * @returns Array of unique duplicate values
 */
export function findDuplicates<T>(arr: readonly T[]): T[] {
  const seen = new Set<T>();
  const duplicates = new Set<T>();
  
  for (const item of arr) {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  }
  
  return Array.from(duplicates);
}

/**
 * Calculates final price with discount if applicable
 * @param orderTotal - Total amount of the order
 * @returns Final amount after applying discount rules
 */
export function calculateFinalPrice(orderTotal: number): number {
  if (!Number.isFinite(orderTotal) || orderTotal < 0) {
    throw new Error('Invalid order total');
  }

  if (orderTotal >= DISCOUNT_THRESHOLD) {
    return orderTotal * (1 - STANDARD_DISCOUNT_RATE);
  }
  
  return orderTotal;
}

/**
 * Safely retrieves a nested property from an object
 * @param obj - Object to query
 * @param path - Dot-notation path to the property
 * @param defaultValue - Value to return if path doesn't exist
 * @returns The value at the path or the default value
 */
export function getNestedProperty<T = any>(
  obj: Record<string, any> | null | undefined,
  path: string,
  defaultValue: T
): T {
  if (!obj || !path) {
    return defaultValue;
  }

  const keys = path.split('.');
  let current: any = obj;

  for (const key of keys) {
    if (current === null || current === undefined || !(key in current)) {
      return defaultValue;
    }
    current = current[key];
  }

  return current as T;
}

/**
 * Retries an async operation with exponential backoff
 * @param fn - Async function to retry
 * @param maxRetries - Maximum number of retry attempts
 * @returns Result of the async function
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = MAX_RETRIES
): Promise<T> {
  let lastError: Error;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (attempt < maxRetries - 1) {
        const delay = RETRY_DELAY_MS * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError!;
}

/**
 * Debounces a function call
 * @param fn - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function debounced(...args: Parameters<T>): void {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      fn(...args);
      timeoutId = null;
    }, delay);
  };
}

/**
 * Creates an immutable copy of an array with an item updated
 * @param arr - Source array
 * @param index - Index to update
 * @param newValue - New value for the item
 * @returns New array with the updated value
 */
export function updateArrayItem<T>(
  arr: readonly T[],
  index: number,
  newValue: T
): T[] {
  if (index < 0 || index >= arr.length) {
    throw new Error('Index out of bounds');
  }

  return [
    ...arr.slice(0, index),
    newValue,
    ...arr.slice(index + 1)
  ];
}

/**
 * Type guard to check if value is defined
 * @param value - Value to check
 * @returns true if value is not null or undefined
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * Validates email format
 * @param email - Email string to validate
 * @returns true if email format is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
