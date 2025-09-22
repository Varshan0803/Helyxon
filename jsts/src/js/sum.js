'use strict';

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askNumber(promptText) {
  return new Promise((resolve) => {
    rl.question(promptText, (answer) => {
      const value = parseFloat(answer);
      if (Number.isNaN(value)) {
        console.log('Please enter a valid number.');
        resolve(askNumber(promptText));
      } else {
        resolve(value);
      }
    });
  });
}

(async function main() {
  try {
    const first = await askNumber('Enter first number: ');
    const second = await askNumber('Enter second number: ');
    const sum = first + second;
    console.log(`Sum: ${sum}`);
  } catch (error) {
    console.error('An error occurred:', error);
  } finally {
    rl.close();
  }
})();