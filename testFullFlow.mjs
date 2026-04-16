import { initialProducts } from './src/data/initialProducts.js';
import commandProcessor from './src/services/nlp/commandProcessor.js';

// Simulate React CartContext behavior
class MockCart {
  constructor() {
    this.items = [];
  }

  addToCart(product, quantity = 1) {
    console.log(`  → addToCart called with quantity=${quantity}`);
    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      console.log(`    Product exists, updating quantity from ${existing.quantity} to ${existing.quantity + quantity}`);
      existing.quantity += quantity;
    } else {
      console.log(`    Product new, adding with quantity=${quantity}`);
      this.items.push({ ...product, quantity });
    }
  }

  getCart() {
    return this.items;
  }
}

const mockCart = new MockCart();

commandProcessor.setProducts(initialProducts);
commandProcessor.setCallbacks({
  addToCart: (product, quantity = 1) => {
    console.log(`✓ Callback invoked: addToCart("${product.name}", ${quantity})`);
    mockCart.addToCart(product, quantity);
  }
});

async function test() {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║   TESTING QUANTITY-BASED ADD TO CART      ║');
  console.log('╚════════════════════════════════════════════╝\n');

  const commands = [
    'add 3 apples to cart',
    'add 5 headphones to cart',
    'add 2 smart watches'
  ];

  for (const cmd of commands) {
    console.log(`\n📝 Command: "${cmd}"`);
    console.log('─'.repeat(50));
    
    mockCart.items = []; // Clear cart
    
    const result = await commandProcessor.processCommand(cmd);
    
    console.log(`\n📢 Response: "${result.response}"`);
    console.log(`\n🛒 Cart contents after:`, 
      mockCart.getCart().map(i => `${i.quantity}x ${i.name}`).join(', '));
    
    const addedQty = mockCart.getCart()[0]?.quantity || 0;
    const expectedQty = result.result.quantity;
    
    if (addedQty === expectedQty) {
      console.log(`✅ CORRECT: Added ${addedQty} items (expected ${expectedQty})`);
    } else {
      console.log(`❌ ERROR: Added ${addedQty} items but expected ${expectedQty}`);
    }
  }
}

test();
