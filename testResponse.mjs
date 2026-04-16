import commandProcessor from './src/services/nlp/commandProcessor.js';
import { initialProducts } from './src/data/initialProducts.js';
import { applyDynamicPricing } from './src/services/pricingService.js';

const priced = applyDynamicPricing(initialProducts);
commandProcessor.setProducts(priced);
commandProcessor.setCallbacks({
  addToCart: (product) => console.log('✅ addToCart:', product.name),
  removeFromCart: () => {},
  clearCart: () => {},
  getCartTotal: () => 0,
  filterByCategory: () => {},
  applyFilters: () => {},
  logout: () => {}
});

async function testCommand(cmd) {
  console.log('\n========================================');
  console.log('COMMAND:', cmd);
  console.log('========================================');
  
  const fullResult = await commandProcessor.processCommand(cmd);
  
  console.log('Full Result:', JSON.stringify(fullResult, null, 2));
  console.log('\n✅ RESPONSE:', fullResult.response);
}

await testCommand('add 3 apples to cart');
await testCommand('add 5 headphones to cart');
await testCommand('add milk to cart');
