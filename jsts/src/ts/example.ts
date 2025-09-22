// Variables with explicit types
const username: string = 'Alice';
let totalScore: number = 42;
const isActive: boolean = true;
const tags: string[] = ['ts', 'js', 'node'];

// Interface Student { id: number; name: string; age: number }
export interface Student {
  id: number;
  name: string;
  age: number;
}

// Function with typed arguments and return value
export function multiply(a: number, b: number): number {
  return a * b;
}

// Demo usage
const result: number = multiply(6, 7);
const student: Student = { id: 1, name: 'Bob', age: 20 };

console.log('username:', username);
console.log('totalScore:', totalScore);
console.log('isActive:', isActive);
console.log('tags:', tags);
console.log('multiply(6, 7):', result);
console.log('student:', student);