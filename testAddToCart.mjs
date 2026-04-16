import intentClassifier from './src/services/nlp/intentClassifier.js';
import commandProcessor from './src/services/nlp/commandProcessor.js';
import { initialProducts } from './src/data/initialProducts.js';
import { applyDynamicPricing } from './src/services/pricingService.js';

// set up products and callbacks
const priced = applyDynamicPricing(initialProducts);
commandProcessor.setProducts(priced);
commandProcessor.setCallbacks({
  addToCart: (product) => {
    console.log('✅ CALLBACK: addToCart called with:', product.name);
  },
  removeFromCart: () => {},
  clearCart: () => {},
  getCartTotal: () => 0,
  filterByCategory: () => {},
  applyFilters: () => {},
  logout: () => {}
});

const testCases = [
  'add apples to cart',
  'add 1 apple to cart',
  'add 2 apples to cart',
  'add 3 apples to cart',
  'add 5 headphones to cart',
  'add headphones to cart'
];

for (let cmd of testCases) {
  console.log('\n========================================');
  console.log('COMMAND:', cmd);
  console.log('========================================');
  
  const intent = intentClassifier.classifyIntent(cmd);
  const entities = intentClassifier.extractEntities(cmd);
  
  console.log('Intent Detected:', intent.intent);
  console.log('Entities Found:', JSON.stringify(entities, null, 2));
  
  const result = await commandProcessor.executeIntent(intent.intent, entities, cmd);
  
  console.log('\nResult:', result);
  console.log('Success:', result.success);
  if (result.success) {
    console.log('Product Found:', result.product?.name);
    console.log('Quantity:', result.quantity);
    console.log('Message:', result.message);
  } else {
    console.log('Error:', result.message);
  }
}
