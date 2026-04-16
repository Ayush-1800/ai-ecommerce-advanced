import compromise from 'compromise';

// Lightweight, browser-friendly intent classifier using keyword matching.
class IntentClassifier {
  constructor() {
    // Define simple keyword-based rules for intents.
    this.intentKeywords = {
      add_to_cart: ['add', 'put', 'buy', 'purchase', 'get', 'add to cart'],
      search: ['search', 'find', 'look for', 'find product'],
      show_category: ['show', 'display', 'view', 'show category'],
      view_cart: ['cart', 'basket', 'my cart', 'show my cart', 'view cart'],
      recommendations: ['recommend', 'suggest', 'what do you recommend'],
      checkout: ['checkout', 'complete', 'finish', 'proceed to payment', 'buy now'],
      help: ['help', 'what can you do', 'commands', 'voice commands'],
      list_products: ['list', 'show all', 'all products', 'list all products'],
      price_check: ['price', 'how much', 'cost', 'what is the price'],
      stock_check: ['stock', 'available', 'in stock', 'how many'],
      product_details: ['details', 'tell me about', 'describe', 'information about'],
      remove_from_cart: ['remove', 'delete', 'take out', 'remove from cart'],
      clear_cart: ['clear', 'empty cart', 'clear cart'],
      cart_total: ['total', 'cart total', 'how much is my cart', 'sum'],
      filter_products: ['filter', 'filter by', 'sort'],
      product_rating: ['rating', 'reviews', 'how is the rating'],
      compare_products: ['compare', 'compare products'],
      view_order_history: ['history', 'orders', 'my orders', 'past orders'],
      logout: ['logout', 'exit', 'sign out', 'bye', 'goodbye'],
      apply_filters: ['apply filters', 'filter results', 'refine']
    };
  }

  classifyIntent(text) {
    const normalized = (text || '').toLowerCase();

    // Priority-based intent detection (longer phrases first to avoid conflicts)
    const priorityIntents = [
      { intent: 'add_to_cart', phrases: ['add to cart', 'add', 'put', 'buy', 'purchase', 'get'] },
      { intent: 'remove_from_cart', phrases: ['remove from cart', 'remove', 'delete', 'take out'] },
      { intent: 'clear_cart', phrases: ['clear cart', 'clear my cart', 'empty cart'] },
      { intent: 'cart_total', phrases: ['cart total', 'how much is my cart', 'total'] },
      { intent: 'navigate', phrases: ['go to cart', 'open cart', 'show cart', 'go to products', 'show products', 'open products', 'go to home', 'show home', 'go to recommendations', 'show recommendations', 'go to checkout', 'checkout'] },
      { intent: 'view_cart', phrases: ['show my cart', 'view cart', 'my cart'] },
      { intent: 'view_order_history', phrases: ['order history', 'show my orders', 'my orders', 'past orders', 'history'] },
      { intent: 'search', phrases: ['search for', 'search', 'find', 'look for'] },
      { intent: 'compare_products', phrases: ['compare', 'compare products'] },
      { intent: 'product_details', phrases: ['tell me about', 'details', 'describe', 'information about'] },
      { intent: 'product_rating', phrases: ['how is the rating', 'rating', 'reviews'] },
      { intent: 'price_check', phrases: ['what is the price', 'price', 'how much', 'cost'] },
      { intent: 'stock_check', phrases: ['in stock', 'stock', 'available', 'how many'] },
      { intent: 'list_products', phrases: ['list all products', 'list products', 'list all', 'show all'] },
      { intent: 'recommendations', phrases: ['what do you recommend', 'recommend', 'suggest'] },
      { intent: 'checkout', phrases: ['checkout', 'complete', 'finish', 'proceed to payment', 'buy now'] },
      { intent: 'apply_filters', phrases: ['apply filters', 'filter results', 'filter', 'refine'] },
      { intent: 'logout', phrases: ['logout', 'exit', 'sign out', 'bye', 'goodbye'] },
      { intent: 'help', phrases: ['what can you do', 'help', 'commands', 'voice commands'] },
      { intent: 'show_category', phrases: ['show category'] }
    ];

    for (let intentObj of priorityIntents) {
      for (let phrase of intentObj.phrases) {
        if (normalized.includes(phrase)) {
          const confidence = Math.min(1, phrase.split(' ').length / 3);
          return {
            intent: intentObj.intent,
            confidence,
            originalText: text
          };
        }
      }
    }

    // if no phrase matched but user mentioned a known category, treat as show_category
    const doc = compromise(text || '');
    const categories = this.extractCategories(doc);
    if (categories.length > 0) {
      return {
        intent: 'show_category',
        confidence: 0.5,
        originalText: text
      };
    }

    return {
      intent: 'unknown',
      confidence: 0,
      originalText: text
    };
  }

  extractEntities(text) {
    const doc = compromise(text || '');

    const products = this.extractProducts(doc);
    const categories = this.extractCategories(doc);
    const quantities = this.extractQuantities(doc);
    const actions = this.extractActions(doc);

    return { products, categories, quantities, actions };
  }

  extractProducts(doc) {
    const text = doc.text().toLowerCase();
    const productKeywords = [
      'apples', 'apple', 'milk', 'bread', 'eggs', 'egg', 'bananas', 'banana', 'yogurt',
      'cheese', 'tomato', 'sauce', 'honey', 'almond butter', 'almond', 'cereal', 'orange juice', 'juice', 'chocolate', 'olive oil',
      'headphones', 'headphone', 'mouse', 'keyboard', 'speaker', 'charger', 'watch', 'hub',
      'earbuds', 'earbud', 'webcam', 'flash drive', 'hdmi', 'stand', 'protector',
      'wireless', 'bluetooth', 'smart'
    ];

    return productKeywords.filter(k => text.includes(k));
  }

  extractCategories(doc) {
    const text = doc.text().toLowerCase();
    const categories = [];
    if (text.includes('electronic') || text.includes('electronics') || text.includes('tech')) categories.push('electronics');
    if (text.includes('grocery') || text.includes('groceries') || text.includes('food')) categories.push('grocery');
    return categories;
  }

  extractQuantities(doc) {
    // Convert both digit and word-based numbers ("3", "three") into integers
    const numbers = doc.numbers().toNumber().out('array');
    return numbers
      .map(n => parseInt(n, 10))
      .filter(n => !isNaN(n));
  }

  extractActions(doc) {
    return doc.verbs().out('array');
  }
}

const intentClassifier = new IntentClassifier();

export default intentClassifier;