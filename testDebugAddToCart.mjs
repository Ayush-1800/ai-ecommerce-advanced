import commandProcessor from './src/services/nlp/commandProcessor.js';
import { initialProducts } from './src/data/initialProducts.js';

commandProcessor.setProducts(initialProducts);

let addedItems = [];
commandProcessor.setCallbacks({
  addToCart: (product) => {
    addedItems.push(product);
    console.log(`Callback fired: Adding ${product.name}`);
  }
});

async function test() {
  const commands = [
    'add 3 apples to cart',
    'add 5 headphones to cart',
    'add milk'
  ];

  for (const cmd of commands) {
    console.log('\n========================================');
    console.log(`Testing: "${cmd}"`);
    console.log('========================================');
    
    const fullResult = await commandProcessor.processCommand(cmd);
    
    console.log('\nFull Result Object:');
    console.log(JSON.stringify(fullResult, null, 2));
    
    console.log('\nGenerated Response:');
    console.log(fullResult.response);
    
    console.log(`\nCallback invoked ${addedItems.length} times`);
    
    addedItems = [];
  }
}

test();
