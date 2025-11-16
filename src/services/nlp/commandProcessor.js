import intentClassifier from './intentClassifier';

class CommandProcessor {
  constructor() {
    this.products = null;
    this.callbacks = {};
  }

  setProducts(products) {
    this.products = products;
  }

  setCallbacks(callbacks) {
    this.callbacks = callbacks;
  }

  async processCommand(voiceText) {
    // Classify intent
    const { intent, confidence, originalText } = intentClassifier.classifyIntent(voiceText);
    
    // Extract entities
    const entities = intentClassifier.extractEntities(voiceText);
    
    console.log('Intent:', intent);
    console.log('Confidence:', confidence);
    console.log('Entities:', entities);
    
    // Process based on intent
    const result = await this.executeIntent(intent, entities, originalText);
    
    return {
      intent,
      confidence,
      entities,
      result,
      response: this.generateResponse(intent, result)
    };
  }

  async executeIntent(intent, entities, originalText) {
    switch (intent) {
      case 'add_to_cart':
        return this.handleAddToCart(entities);
      
      case 'search':
        return this.handleSearch(entities);
      
      case 'show_category':
        return this.handleShowCategory(entities);
      
      case 'view_cart':
        return this.handleViewCart();
      
      case 'recommendations':
        return this.handleRecommendations();
      
      case 'checkout':
        return this.handleCheckout();
      
      case 'help':
        return this.handleHelp();
      
      default:
        return { success: false, message: 'I didn\'t understand that command.' };
    }
  }

  handleAddToCart(entities) {
    if (entities.products.length === 0) {
      return { success: false, message: 'Please specify a product to add.' };
    }

    const productName = entities.products[0];
    const product = this.findProduct(productName);
    
    if (product) {
      if (this.callbacks.addToCart) {
        this.callbacks.addToCart(product);
      }
      return { 
        success: true, 
        message: `Added ${product.name} to your cart.`,
        product 
      };
    } else {
      return { 
        success: false, 
        message: `Sorry, I couldn't find ${productName}.` 
      };
    }
  }

  handleSearch(entities) {
    const searchTerm = entities.products[0] || entities.categories[0] || '';
    
    if (this.callbacks.search) {
      this.callbacks.search(searchTerm);
    }
    
    return { 
      success: true, 
      message: `Searching for ${searchTerm}...`,
      searchTerm 
    };
  }

  handleShowCategory(entities) {
    const category = entities.categories[0] || 'all';
    
    if (this.callbacks.changeCategory) {
      this.callbacks.changeCategory(category);
    }
    
    return { 
      success: true, 
      message: `Showing ${category} products.`,
      category 
    };
  }

  handleViewCart() {
    if (this.callbacks.viewCart) {
      this.callbacks.viewCart();
    }
    
    return { 
      success: true, 
      message: 'Opening your shopping cart.' 
    };
  }

  handleRecommendations() {
    return { 
      success: true, 
      message: 'Here are my recommendations for you.' 
    };
  }

  handleCheckout() {
    if (this.callbacks.checkout) {
      this.callbacks.checkout();
    }
    
    return { 
      success: true, 
      message: 'Proceeding to checkout.' 
    };
  }

  handleHelp() {
    return {
      success: true,
      message: 'I can help you with: adding items to cart, searching products, showing categories, viewing your cart, and getting recommendations.',
      commands: [
        'Add [product] to cart',
        'Search for [product]',
        'Show [category]',
        'Show my cart',
        'What do you recommend',
        'Checkout'
      ]
    };
  }

  findProduct(productName) {
    if (!this.products) return null;
    
    const normalized = productName.toLowerCase();
    return this.products.find(p => 
      p.name.toLowerCase().includes(normalized) ||
      normalized.includes(p.name.toLowerCase().split(' ')[0])
    );
  }

  generateResponse(intent, result) {
    if (!result.success) {
      return result.message;
    }

    const responses = {
      'add_to_cart': [
        `Great choice! I've added ${result.product?.name} to your cart.`,
        `${result.product?.name} is now in your cart.`,
        `Done! ${result.product?.name} has been added.`
      ],
      'search': [
        `Looking for ${result.searchTerm}...`,
        `Searching for ${result.searchTerm} products.`
      ],
      'show_category': [
        `Here are the ${result.category} items.`,
        `Showing ${result.category} products now.`
      ],
      'view_cart': [
        `Opening your cart.`,
        `Let's see what's in your cart.`
      ],
      'recommendations': [
        `Based on your preferences, I recommend these items.`,
        `Here are some products you might like.`
      ],
      'checkout': [
        `Let's complete your order.`,
        `Proceeding to checkout now.`
      ],
      'help': [
        result.message
      ]
    };

    const intentResponses = responses[intent] || [result.message];
    return intentResponses[Math.floor(Math.random() * intentResponses.length)];
  }
}

export default new CommandProcessor();