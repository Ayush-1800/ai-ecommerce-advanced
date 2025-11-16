import compromise from 'compromise';

// Lightweight, browser-friendly intent classifier using keyword matching.
class IntentClassifier {
  constructor() {
    // Define simple keyword-based rules for intents.
    this.intentKeywords = {
      add_to_cart: ['add', 'put', 'buy', 'purchase', 'get'],
      search: ['search', 'find', 'look for'],
      show_category: ['show', 'display', 'view'],
      view_cart: ['cart', 'basket', 'my cart', 'show my cart', 'view cart'],
      recommendations: ['recommend', 'suggest', 'what do you recommend'],
      checkout: ['checkout', 'complete', 'finish', 'proceed to payment'],
      help: ['help', 'what can you do', 'commands']
    };
  }

  classifyIntent(text) {
    const normalized = (text || '').toLowerCase();

    // Simple scoring by keyword presence
    let bestIntent = 'unknown';
    let bestScore = 0;

    Object.keys(this.intentKeywords).forEach((intent) => {
      const keywords = this.intentKeywords[intent];
      let score = 0;
      keywords.forEach((kw) => {
        if (normalized.includes(kw)) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        bestIntent = intent;
      }
    });

    // Fallback heuristics
    if (bestIntent === 'unknown') {
      if (normalized.includes('add') && normalized.includes('to cart')) bestIntent = 'add_to_cart';
      else if (normalized.startsWith('search') || normalized.startsWith('find')) bestIntent = 'search';
    }

    // Confidence: simple normalized score
    const confidence = Math.min(1, bestScore / 3);

    return {
      intent: bestIntent,
      confidence,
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
      'headphones', 'mouse', 'keyboard', 'speaker', 'charger', 'watch',
      'apples', 'milk', 'bread', 'eggs', 'bananas', 'yogurt', 'hub'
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
    const numbers = doc.numbers().out('array');
    return numbers.map(n => parseInt(n)).filter(n => !isNaN(n));
  }

  extractActions(doc) {
    return doc.verbs().out('array');
  }
}

const intentClassifier = new IntentClassifier();

export default intentClassifier;