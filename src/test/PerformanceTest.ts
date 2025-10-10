/**
 * Test file for AI Review - Performance Issues
 * This file intentionally contains performance problems
 */

import React, { useState, useEffect } from 'react';

// 🟠 HIGH: Unnecessary re-renders with object creation
export function UserList({ users }: { users: any[] }) {
  // Creating new object on every render - causes unnecessary re-renders
  const config = {
    itemsPerPage: 10,
    sortBy: 'name'
  };

  return (
    <div>
      {users.map(user => (
        <div key={Math.random()}> {/* 🟠 HIGH: Random keys cause full re-render */}
          {user.name}
        </div>
      ))}
    </div>
  );
}

// 🟡 MEDIUM: O(n²) complexity - inefficient algorithm
export function findDuplicates(arr: number[]): number[] {
  const duplicates: number[] = [];
  
  // Nested loops = O(n²) - could be O(n) with Set
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }
  
  return duplicates;
}

// 🟡 MEDIUM: Memory leak - event listener not cleaned
export function ComponentWithLeak() {
  useEffect(() => {
    const handleScroll = () => {
      console.log('Scrolling...');
    };
    
    window.addEventListener('scroll', handleScroll);
    // Missing cleanup! Memory leak
  }, []);

  return <div>Component</div>;
}

// 🟡 MEDIUM: Blocking synchronous operation
export function processLargeArray(data: any[]) {
  // Blocking the main thread with heavy computation
  let result = [];
  for (let i = 0; i < 1000000; i++) {
    result.push(Math.sqrt(i) * Math.PI);
  }
  return result;
}

// 🟡 MEDIUM: Inefficient string concatenation
export function buildHugeString(items: string[]): string {
  let result = '';
  for (let i = 0; i < items.length; i++) {
    result += items[i] + '\n'; // String concatenation in loop - slow!
  }
  return result;
}

// 🔵 LOW: Unnecessary async
export async function getStaticValue() {
  return 42; // No need for async here
}

// 🔵 LOW: Redundant array operations
export function processData(data: number[]): number[] {
  return data
    .map(x => x * 2)
    .filter(x => x > 0)
    .map(x => x + 1)  // Could combine with first map
    .filter(x => x < 100);  // Could combine with first filter
}

// 🟡 MEDIUM: No debouncing on expensive operation
export function SearchComponent({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // Calling on every keystroke - should debounce
  };

  return <input onChange={handleChange} value={query} />;
}

// 🟡 MEDIUM: Deep cloning with JSON (inefficient)
export function cloneObject<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)); // Slow for large objects
}
