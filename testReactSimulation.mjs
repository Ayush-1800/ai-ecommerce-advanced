// Simulate React CartContext with actual state management
// Import modules
import { initialProducts } from './src/data/initialProducts.js';
import commandProcessor from './src/services/nlp/commandProcessor.js';

class ReactCart {
  constructor() {
    this.items = [];
    this.renderCount = 0;
  }

  addToCart(product, quantity = 1) {
    console.log(`[React] addToCart called: ${quantity}x ${product.name}`);
    const existing = this.items.find(item => item.id === product.id);
    
    if (existing) {
      console.log(`  → Product exists with quantity ${existing.quantity}`);
      existing.quantity += quantity;
      console.log(`  → Updated to quantity ${existing.quantity}`);
    } else {
      console.log(`  → Product new, creating with quantity ${quantity}`);
      this.items.push({ ...product, quantity });
    }
    
    this.renderCount++;
    console.log(`[React] State updated. Cart now has:`, 
      this.items.map(i => `${i.quantity}x ${i.name}`).join(', '));
  }

  getCartState() {
    return this.items;
  }
}

const reactCart = new ReactCart();

// Setup command processor with React-like callbacks
commandProcessor.setProducts(initialProducts);
commandProcessor.setCallbacks({
  addToCart: (product, quantity = 1) => {
    console.log(`[CommandProcessor] Callback invoked with quantity=${quantity}`);
    reactCart.addToCart(product, quantity);
  }
});

async function simulateUserAction() {
  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  console.log('║  SIMULATING ACTUAL REACT CART BEHAVIOR                     ║');
  console.log('╚═══════════════════════════════════════════════════════════╝\n');

  const testCommands = [
    'add 3 apples to cart',
    'add 5 headphones to cart',
    'add 2 apples to cart'  // Should update existing apple quantity to 5 (3+2)
  ];

  for (const cmd of testCommands) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`📝 User says: "${cmd}"`);
    console.log('='.repeat(60));
    
    const result = await commandProcessor.processCommand(cmd);
    
    console.log(`\n✓ Voice Response: "${result.response}"`);
    console.log(`\n📊 Current Cart State:`);
    reactCart.getCartState().forEach(item => {
      console.log(`   - ${item.quantity}x ${item.name} @ $${item.currentPrice} = $${(item.quantity * item.currentPrice).toFixed(2)}`);
    });
  }
  
  console.log(`\n${'='.repeat(60)}`);
  console.log('FINAL VERIFICATION:');
  console.log('='.repeat(60));
  const finalCart = reactCart.getCartState();
  console.log(`Total items in cart: ${finalCart.length}`);
  finalCart.forEach(item => {
    console.log(`✓ ${item.quantity}x ${item.name}`);
  });
}

simulateUserAction();
