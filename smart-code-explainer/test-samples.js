// Sample JavaScript code for testing the Smart Code Explainer extension
// Select any function below and use Ctrl+Shift+E to explain it

// Example 1: Simple function
function calculateTotal(items, tax) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  return subtotal * (1 + tax);
}

// Example 2: Async function
async function fetchUserData(userId) {
  const response = await fetch(`/api/users/${userId}`);
  const data = await response.json();
  return data;
}

// Example 3: Arrow function
const getUserName = (user) => {
  return user.firstName + ' ' + user.lastName;
};

// Example 4: Function with default parameters
function createGreeting(name, greeting = 'Hello') {
  return `${greeting}, ${name}!`;
}

// Example 5: Complex function
function validateEmail(email) {
  if (!email) {
    return false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return false;
  }
  
  return true;
}

// Example 6: Class
class UserManager {
  constructor() {
    this.users = [];
  }
  
  addUser(user) {
    this.users.push(user);
  }
  
  getUserById(id) {
    return this.users.find(user => user.id === id);
  }
  
  removeUser(id) {
    this.users = this.users.filter(user => user.id !== id);
  }
}

// Example 7: Variable declarations
const API_URL = 'https://api.example.com';
let currentUser = null;
var isLoggedIn = false;

// Example 8: Function with loops
function sumArray(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

// Example 9: Function with conditionals
function getDiscountPrice(price, userType) {
  if (userType === 'premium') {
    return price * 0.8; // 20% discount
  } else if (userType === 'regular') {
    return price * 0.9; // 10% discount
  } else {
    return price; // No discount
  }
}

// Example 10: Method-style function
const calculator = {
  add(a, b) {
    return a + b;
  },
  
  subtract(a, b) {
    return a - b;
  },
  
  multiply(a, b) {
    return a * b;
  }
};

// Made with Bob
