const intentClassifier = require('./src/services/nlp/intentClassifier').default;
const commandProcessor = require('./src/services/nlp/commandProcessor').default;

const tests = [
  'add 3 apples to cart',
  'list all products',
  'show my cart',
  'show electronics',
  'search for milk',
  'what is the price of headphones',
  'is milk in stock',
  'tell me about the smart watch',
  'remove apples from cart',
  'clear my cart',
  'what is my cart total',
  'show me product reviews',
  'compare headphones and earbuds',
  'show my order history',
  'filter by grocery',
  'logout',
  'apply filters',
  'add another item to cart',
  'help me',
];

for (let t of tests) {
  const intent = intentClassifier.classifyIntent(t);
  const entities = intentClassifier.extractEntities(t);
  const result = commandProcessor.executeIntent(intent.intent, entities, t);
  console.log('---');
  console.log('Input:', t);
  console.log('Intent:', intent);
  console.log('Entities:', entities);
  console.log('Result:', result);
  console.log('Response:', commandProcessor.generateResponse(intent.intent, result));
}
