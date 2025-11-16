const natural = require('natural');
const fs = require('fs');
const path = require('path');

const classifier = new natural.BayesClassifier();

// Training data
const trainingData = [
  // Add to cart
  { text: 'add headphones to cart', intent: 'add_to_cart' },
  { text: 'put wireless mouse in my cart', intent: 'add_to_cart' },
  { text: 'I want to buy apples', intent: 'add_to_cart' },
  { text: 'add milk to my basket', intent: 'add_to_cart' },
  
  // Search
  { text: 'search for milk', intent: 'search' },
  { text: 'find electronics', intent: 'search' },
  { text: 'look for wireless headphones', intent: 'search' },
  
  // Category
  { text: 'show electronics', intent: 'show_category' },
  { text: 'display grocery items', intent: 'show_category' },
  
  // Cart
  { text: 'show my cart', intent: 'view_cart' },
  { text: 'what is in my basket', intent: 'view_cart' },
  
  // More training data...
];

// Train classifier
trainingData.forEach(data => {
  classifier.addDocument(data.text, data.intent);
});

classifier.train();

// Save the trained model
const modelPath = path.join(__dirname, '..', 'src', 'services', 'nlp', 'trained-model.json');
classifier.save(modelPath, (err) => {
  if (err) {
    console.error('Error saving model:', err);
  } else {
    console.log('NLP model trained and saved successfully!');
  }
});