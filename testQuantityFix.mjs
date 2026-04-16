import commandProcessor from './src/services/nlp/commandProcessor.js';
import { initialProducts } from './src/data/initialProducts.js';

commandProcessor.setProducts(initialProducts);

let cartItems = [];

commandProcessor.setCallbacks({
  addToCart: (product, quantity = 1) => {
    console.log(`Adding ${quantity} x ${product.name}`);
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cartItems.push({ ...product, quantity });
    }
  }
});

async function test() {
  console.log('\n=== Testing Quantity-Based Add to Cart ===\n');
  
  const tests = [
    'add 3 apples to cart',
    'add 5 headphones to cart',
    'add 2 smart watches to cart',
    'add milk'
  ];
  
  for (const cmd of tests) {
    console.log(`\nCommand: "${cmd}"`);
    console.log('---');
    cartItems = [];
    
    const result = await commandProcessor.processCommand(cmd);
    console.log(`Response: ${result.response}`);
    console.log(`Cart after: ${cartItems.map(i => `${i.quantity}x ${i.name}`).join(', ')}`);
  }
}

test();
