import intentClassifier from './intentClassifier.js';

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
      
      case 'navigate':
        return this.handleNavigate(entities, originalText);

      case 'view_cart':
        return this.handleViewCart();
      
      case 'recommendations':
        return this.handleRecommendations();
      
      case 'checkout':
        return this.handleCheckout();
      
      case 'help':
        return this.handleHelp();

      case 'list_products':
        return this.handleListProducts();

      case 'price_check':
        return this.handlePriceCheck(entities);

      case 'stock_check':
        return this.handleStockCheck(entities);

      case 'product_details':
        return this.handleProductDetails(entities);

      case 'remove_from_cart':
        return this.handleRemoveFromCart(entities);

      case 'clear_cart':
        return this.handleClearCart();

      case 'cart_total':
        return this.handleCartTotal();

      case 'filter_products':
        return this.handleFilterProducts(entities);

      case 'product_rating':
        return this.handleProductRating(entities);

      case 'compare_products':
        return this.handleCompareProducts(entities);

      case 'view_order_history':
        return this.handleOrderHistory();

      case 'logout':
        return this.handleLogout();

      case 'apply_filters':
        return this.handleApplyFilters(entities);
      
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
    const quantity = entities.quantities.length > 0 ? entities.quantities[0] : 1;
    
    if (product) {
      console.log(`[CommandProcessor] handleAddToCart - quantity=${quantity}, product=${product.name}`);
      if (this.callbacks.addToCart) {
        console.log(`[CommandProcessor] Calling callback with quantity=${quantity}`);
        // Pass product with quantity to avoid React state batching issues
        this.callbacks.addToCart(product, quantity);
      } else {
        console.log(`[CommandProcessor] ERROR: No addToCart callback registered!`);
      }
      const quantityText = quantity > 1 ? `${quantity} ${product.name}` : product.name;
      return { 
        success: true, 
        message: `Added ${quantityText} to your cart.`,
        product,
        quantity
      };
    } else {
      return { 
        success: false, 
        message: `Sorry, I couldn't find ${productName}.` 
      };
    }
  }

  // Navigation handled in handleNavigate below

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
        'Checkout',
        'List all products',
        'What is the price of [product]',
        'Is [product] in stock',
        'Tell me about [product]',
        'Remove [product] from cart',
        'Clear my cart',
        'What is my cart total',
        'Show product reviews',
        'View my orders',
        'Logout'
      ]
    };
  }

  handleListProducts() {
    if (!this.products) {
      return { success: false, message: 'No products available.' };
    }
    
    const productCount = this.products.length;
    const categories = [...new Set(this.products.map(p => p.category))];
    
    return {
      success: true,
      message: `I have ${productCount} products available in ${categories.length} categories: ${categories.join(', ')}.`,
      productCount,
      categories,
      products: this.products
    };
  }

  handlePriceCheck(entities) {
    if (entities.products.length === 0) {
      return { success: false, message: 'Please specify a product to check the price.' };
    }

    const productName = entities.products[0];
    const product = this.findProduct(productName);

    if (product) {
      const priceChange = ((product.currentPrice - product.basePrice) / product.basePrice * 100).toFixed(1);
      const priceIndicator = priceChange > 0 ? `increased by ${priceChange}%` : `reduced by ${Math.abs(priceChange)}%`;
      
      return {
        success: true,
        message: `${product.name} is currently priced at $${product.currentPrice}. Originally $${product.basePrice}, price has ${priceIndicator}.`,
        product,
        basePrice: product.basePrice,
        currentPrice: product.currentPrice,
        priceChange
      };
    } else {
      return {
        success: false,
        message: `I couldn't find ${productName} in our catalog.`
      };
    }
  }

  handleStockCheck(entities) {
    if (entities.products.length === 0) {
      return { success: false, message: 'Please specify a product to check stock.' };
    }

    const productName = entities.products[0];
    const product = this.findProduct(productName);

    if (product) {
      const stockStatus = product.stock > 20 ? 'in stock' : product.stock > 5 ? 'limited stock' : 'low stock';
      
      return {
        success: true,
        message: `${product.name} has ${product.stock} units ${stockStatus}.`,
        product,
        stock: product.stock,
        inStock: product.stock > 0
      };
    } else {
      return {
        success: false,
        message: `I couldn't find ${productName} in our catalog.`
      };
    }
  }

  handleProductDetails(entities) {
    if (entities.products.length === 0) {
      return { success: false, message: 'Please specify a product.' };
    }

    const productName = entities.products[0];
    const product = this.findProduct(productName);

    if (product) {
      return {
        success: true,
        message: `${product.name}. ${product.description}. Price: $${product.currentPrice}. Rating: ${product.rating} out of 5 stars. ${product.stock} in stock.`,
        product,
        details: {
          name: product.name,
          description: product.description,
          price: product.currentPrice,
          rating: product.rating,
          stock: product.stock,
          category: product.category
        }
      };
    } else {
      return {
        success: false,
        message: `I couldn't find ${productName}.`
      };
    }
  }

  handleRemoveFromCart(entities) {
    if (entities.products.length === 0) {
      return { success: false, message: 'Please specify which product to remove.' };
    }

    const productName = entities.products[0];
    const product = this.findProduct(productName);

    if (product && this.callbacks.removeFromCart) {
      this.callbacks.removeFromCart(product.id);
      return {
        success: true,
        message: `Removed ${product.name} from your cart.`,
        product
      };
    } else {
      return {
        success: false,
        message: `Could not remove ${productName} from cart.`
      };
    }
  }

  handleClearCart() {
    if (this.callbacks.clearCart) {
      this.callbacks.clearCart();
    }

    return {
      success: true,
      message: 'Your cart has been cleared.'
    };
  }

  handleCartTotal() {
    if (this.callbacks.getCartTotal) {
      const total = this.callbacks.getCartTotal();
      return {
        success: true,
        message: `Your cart total is $${total.toFixed(2)}.`,
        total
      };
    }

    return {
      success: true,
      message: 'Your cart is empty.'
    };
  }

  handleFilterProducts(entities) {
    const category = entities.categories[0] || 'all';
    
    if (this.callbacks.filterByCategory) {
      this.callbacks.filterByCategory(category);
    }

    return {
      success: true,
      message: `Filtering products by ${category}.`,
      filter: category
    };
  }

  handleProductRating(entities) {
    if (entities.products.length === 0) {
      return { success: false, message: 'Please specify a product to check ratings.' };
    }

    const productName = entities.products[0];
    const product = this.findProduct(productName);

    if (product) {
      const ratingLevel = product.rating >= 4.6 ? 'highly rated' : product.rating >= 4.2 ? 'well rated' : 'rated';
      
      return {
        success: true,
        message: `${product.name} is ${ratingLevel} with ${product.rating} stars out of 5. It has sold ${product.sales} units.`,
        product,
        rating: product.rating,
        sales: product.sales
      };
    } else {
      return {
        success: false,
        message: `I couldn't find ${productName}.`
      };
    }
  }

  handleCompareProducts(entities) {
    // attempt to find two distinct products from entity list
    const found = [];
    for (const name of entities.products) {
      const prod = this.findProduct(name);
      if (prod && !found.find(p => p.id === prod.id)) {
        found.push(prod);
      }
      if (found.length === 2) break;
    }

    if (found.length < 2) {
      return { success: false, message: 'Please specify at least two different products to compare.' };
    }

    const [product1, product2] = found;
    const priceDiff = Math.abs(product1.currentPrice - product2.currentPrice).toFixed(2);
    const cheaperProduct = product1.currentPrice < product2.currentPrice ? product1.name : product2.name;

    return {
      success: true,
      message: `Comparing ${product1.name} at $${product1.currentPrice} with ${product2.name} at $${product2.currentPrice}. ${cheaperProduct} is cheaper by $${priceDiff}.`,
      product1,
      product2,
      comparison: {
        priceDifference: priceDiff,
        cheaper: cheaperProduct
      }
    };
  }

  handleOrderHistory() {
    return {
      success: true,
      message: 'Opening your order history. You can view all your previous purchases here.',
      action: 'viewOrderHistory'
    };
  }

  handleLogout() {
    if (this.callbacks.logout) {
      this.callbacks.logout();
    }

    return {
      success: true,
      message: 'Logging you out. See you again soon!'
    };
  }

  handleApplyFilters(entities) {
    const category = entities.categories[0];
    const priceRange = entities.quantities.length > 0 ? entities.quantities : null;

    if (this.callbacks.applyFilters) {
      this.callbacks.applyFilters({ category, priceRange });
    }

    return {
      success: true,
      message: `Applying filters for ${category || 'all categories'}.`,
      filters: { category, priceRange }
    };
  }

  handleNavigate(entities, originalText) {
    // Determine intent target based on recognized keywords
    const text = (originalText || '').toLowerCase();

    const normalized = text.replace(/\s+/g, ' ').trim();

    const goToCart = /\b(go to|open|show)\s+(my\s+)?(cart|basket)\b/.test(normalized);
    const goToProducts = /\b(go to|open|show)\s+(products|store|shop|home)\b/.test(normalized);
    const goToRecommendations = /\b(go to|open|show)\s+(recommendations|recommended|suggestions)\b/.test(normalized);
    const goToCheckout = /\b(go to|open|show|checkout|buy)\b/.test(normalized) && normalized.includes('checkout');

    let page = null;

    if (goToCart) page = 'cart';
    else if (goToCheckout) page = 'cart';
    else if (goToRecommendations) page = 'recommendations';
    else if (goToProducts) page = 'products';

    if (page && this.callbacks.navigate) {
      this.callbacks.navigate(page);
      return {
        success: true,
        message: `Navigating to ${page}.`,
        page
      };
    }

    return {
      success: false,
      message: 'Sorry, I could not determine where to navigate.'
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
        result.quantity > 1 
          ? `Perfect! I've added ${result.quantity} ${result.product?.name} to your cart.`
          : `Great choice! I've added ${result.product?.name} to your cart.`,
        result.quantity > 1
          ? `${result.quantity} ${result.product?.name} are now in your cart.`
          : `${result.product?.name} is now in your cart.`,
        result.quantity > 1
          ? `Done! Added ${result.quantity} items to your cart.`
          : `Done! ${result.product?.name} has been added.`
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
      ],
      'list_products': [
        `I found ${result.productCount} products for you.`,
        `We have ${result.productCount} items available.`
      ],
      'price_check': [
        `The current price for ${result.product?.name} is $${result.currentPrice}.`,
        `${result.product?.name} costs $${result.currentPrice} right now.`
      ],
      'stock_check': [
        `${result.product?.name} has ${result.stock} units in stock.`,
        `We have ${result.stock} of ${result.product?.name} available.`
      ],
      'product_details': [
        `Here's what I know about ${result.product?.name}.`,
        `Let me tell you about ${result.product?.name}.`
      ],
      'remove_from_cart': [
        `I've removed ${result.product?.name} from your cart.`,
        `${result.product?.name} has been removed.`
      ],
      'clear_cart': [
        `Your shopping cart is now empty.`,
        `All items have been removed from your cart.`
      ],
      'cart_total': [
        `Your cart total is $${result.total?.toFixed(2)}.`,
        `The total amount is $${result.total?.toFixed(2)}.`
      ],
      'navigate': [
        `Taking you to ${result.page}.`,
        `Navigating to ${result.page}.`
      ],
      'filter_products': [
        `Showing ${result.filter} products.`,
        `Filtering by ${result.filter}.`
      ],
      'product_rating': [
        `${result.product?.name} has a rating of ${result.rating} stars.`,
        `Customers rate ${result.product?.name} at ${result.rating} out of 5.`
      ],
      'compare_products': [
        `Here's the comparison between the two products.`,
        `${result.comparison?.cheaper} is the more affordable option.`
      ],
      'view_order_history': [
        `Here are all your previous orders.`,
        `Let me show you your purchase history.`
      ],
      'logout': [
        `You've been logged out successfully.`,
        `Thank you for shopping with us. Goodbye!`
      ],
      'apply_filters': [
        `Filters applied successfully.`,
        `Filtering your results now.`
      ]
    };

    const intentResponses = responses[intent] || [result.message];
    return intentResponses[Math.floor(Math.random() * intentResponses.length)];
  }
}

const commandProcessor = new CommandProcessor();
export default commandProcessor;