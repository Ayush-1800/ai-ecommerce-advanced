import { initialProducts } from './src/data/initialProducts.js';
import commandProcessor from './src/services/nlp/commandProcessor.js';

// Simulate voice callbacks
const mockCallbacks = {
  addToCart: function(product) {
    console.log('✓ Mock callback: Adding to cart - ' + product.name);
  },
  removeFromCart: function(productId) {
    console.log('✓ Mock callback: Removing product ' + productId);
  },
  search: function(query) {
    console.log('✓ Mock callback: Searching - ' + query);
  },
  changeCategory: function(category) {
    console.log('✓ Mock callback: Changing to category - ' + category);
  }
};

commandProcessor.setProducts(initialProducts);
commandProcessor.setCallbacks(mockCallbacks);

async function runTests() {
  console.log('\n='.repeat(50));
  console.log('Testing Voice Command Processing');
  console.log('='.repeat(50));
  
  const testCases = [
    { text: 'add 3 apples to cart', expected: 'add_to_cart' },
    { text: 'add 5 headphones to cart', expected: 'add_to_cart' },
    { text: 'add milk', expected: 'add_to_cart' },
    { text: 'show electronics', expected: 'show_category' },
    { text: 'search for smart watch', expected: 'search' },
    { text: 'show my cart', expected: 'view_cart' }
  ];
  
  for (const testCase of testCases) {
    console.log('\n' + '-'.repeat(50));
    console.log(`Testing: "${testCase.text}"`);
    console.log('-'.repeat(50));
    
    try {
      const result = await commandProcessor.processCommand(testCase.text);
      const { intent, response, result: commandResult } = result;
      
      console.log(`Intent: ${intent}`);
      console.log(`Expected: ${testCase.expected}`);
      console.log(`Match: ${intent === testCase.expected ? '✓' : '✗'}`);
      console.log(`Success: ${commandResult.success ? '✓' : '✗'}`);
      console.log(`\nGenerated Response:\n"${response}"`);
      
      if (commandResult.quantity) {
        console.log(`Quantity: ${commandResult.quantity}`);
      }
      if (commandResult.product) {
        console.log(`Product: ${commandResult.product.name}`);
      }
    } catch (err) {
      console.error('ERROR:', err.message);
    }
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('All tests completed');
  console.log('='.repeat(50));
}

runTests();
