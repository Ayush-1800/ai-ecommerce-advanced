// src/components/User/VoiceCommandGuide.jsx
import React, { useState } from 'react';
import { HelpCircle, Mic, X, Sparkles, ShoppingCart, Search, Grid, Package } from 'lucide-react';

const VoiceCommandGuide = () => {
  const [isOpen, setIsOpen] = useState(false);

  const commandCategories = [
    {
      category: 'Shopping',
      icon: <ShoppingCart size={20} className="text-indigo-600" />,
      description: 'Add products to your cart',
      commands: [
        { text: 'Add [product name] to cart', example: 'Add wireless headphones to cart' },
        { text: 'Buy [product name]', example: 'Buy fresh milk' },
        { text: 'I want to purchase [product]', example: 'I want to purchase bananas' },
        { text: 'Put [product] in my cart', example: 'Put apples in my cart' },
        { text: 'Get me [product]', example: 'Get me some eggs' }
      ]
    },
    {
      category: 'Search',
      icon: <Search size={20} className="text-green-600" />,
      description: 'Find products quickly',
      commands: [
        { text: 'Search for [product]', example: 'Search for milk' },
        { text: 'Find [product]', example: 'Find electronics' },
        { text: 'Look for [product]', example: 'Look for wireless headphones' },
        { text: 'Show me [product]', example: 'Show me apples' },
        { text: 'I need [product]', example: 'I need bread' }
      ]
    },
    {
      category: 'Navigation',
      icon: <Grid size={20} className="text-purple-600" />,
      description: 'Browse different sections of the store',
      commands: [
        { text: 'Show [category]', example: 'Show electronics' },
        { text: 'Display [category] items', example: 'Display grocery items' },
        { text: 'View [category] section', example: 'View grocery section' },
        { text: 'Show me all [category]', example: 'Show me all electronics' },
        { text: 'Go to cart', example: 'Go to cart' },
        { text: 'Go to products', example: 'Go to products' },
        { text: 'Go to recommendations', example: 'Go to recommendations' },
        { text: 'Go to checkout', example: 'Go to checkout' }
      ]
    },
    {
      category: 'Cart Management',
      icon: <Package size={20} className="text-orange-600" />,
      description: 'Manage your shopping cart',
      commands: [
        { text: 'Show my cart', example: 'Show my cart' },
        { text: 'What\'s in my cart', example: 'What\'s in my cart' },
        { text: 'View shopping cart', example: 'View shopping cart' },
        { text: 'Show cart items', example: 'Show cart items' },
        { text: 'Open my basket', example: 'Open my basket' }
      ]
    },
    {
      category: 'Recommendations',
      icon: <Sparkles size={20} className="text-yellow-600" />,
      description: 'Get AI-powered suggestions',
      commands: [
        { text: 'What do you recommend', example: 'What do you recommend' },
        { text: 'Show recommendations', example: 'Show recommendations' },
        { text: 'Suggest products', example: 'Suggest products' },
        { text: 'What should I buy', example: 'What should I buy' }
      ]
    },
    {
      category: 'Checkout',
      icon: <ShoppingCart size={20} className="text-green-600" />,
      description: 'Complete your purchase',
      commands: [
        { text: 'Checkout', example: 'Checkout' },
        { text: 'Complete my order', example: 'Complete my order' },
        { text: 'Finish shopping', example: 'Finish shopping' },
        { text: 'Proceed to payment', example: 'Proceed to payment' }
      ]
    }
  ];

  return (
    <>
      {/* Floating Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all z-40 group"
        title="Voice Command Help"
      >
        <HelpCircle size={24} />
        <span className="absolute -top-12 right-0 bg-gray-800 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Voice Commands Help
        </span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                  <Mic size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Voice Command Guide</h2>
                  <p className="text-indigo-100 text-sm">Learn how to shop with your voice</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="p-6 space-y-6">
                {/* Getting Started */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-indigo-200 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
                    <Mic className="text-indigo-600" size={20} />
                    Getting Started
                  </h3>
                  <ol className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-3">
                      <span className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                      <span>Click the <strong>Voice Assistant</strong> button in the header</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                      <span>Allow microphone access when prompted</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                      <span>Speak your command clearly</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                      <span>Wait for the AI response and confirmation</span>
                    </li>
                  </ol>
                </div>

                {/* Command Categories */}
                {commandCategories.map((cat, idx) => (
                  <div key={idx} className="border-b border-gray-200 pb-6 last:border-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-gray-100 p-2 rounded-lg">
                        {cat.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{cat.category}</h3>
                        <p className="text-sm text-gray-600">{cat.description}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {cat.commands.map((cmd, cmdIdx) => (
                        <div key={cmdIdx} className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition border border-gray-200">
                          <p className="text-sm text-gray-600 mb-2">{cmd.text}</p>
                          <div className="flex items-center gap-2">
                            <Mic className="text-indigo-600 flex-shrink-0" size={14} />
                            <code className="text-sm font-semibold text-indigo-700 bg-indigo-50 px-3 py-1 rounded">
                              {cmd.example}
                            </code>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Tips & Tricks */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-green-900 mb-3 flex items-center gap-2">
                    <Sparkles className="text-green-600" size={20} />
                    Pro Tips
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Speak naturally - the AI understands various phrasings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Use exact product names for better accuracy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Speak clearly and at a normal pace</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Wait for confirmation before giving another command</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Works best in quiet environments</span>
                    </li>
                  </ul>
                </div>

                {/* Supported Products */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-purple-900 mb-3">Supported Products</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      '🎧 Wireless Headphones',
                      '⌚ Smart Watch',
                      '🔊 Bluetooth Speaker',
                      '🖱️ Wireless Mouse',
                      '🔌 USB-C Hub',
                      '🔋 Portable Charger',
                      '🍎 Organic Apples',
                      '🥛 Fresh Milk',
                      '🍞 Wheat Bread',
                      '🥚 Free Range Eggs',
                      '🍌 Fresh Bananas',
                      '🥄 Greek Yogurt'
                    ].map((product, idx) => (
                      <div key={idx} className="bg-white rounded-lg px-3 py-2 text-sm text-gray-700 border border-purple-200">
                        {product}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Browser Support */}
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-yellow-900 mb-3">Browser Support</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="font-semibold text-green-700 mb-2">✅ Supported:</p>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• Google Chrome (Recommended)</li>
                        <li>• Microsoft Edge</li>
                        <li>• Safari (macOS/iOS)</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-red-700 mb-2">❌ Not Supported:</p>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• Firefox (Limited)</li>
                        <li>• Internet Explorer</li>
                        <li>• Older Mobile Browsers</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Troubleshooting */}
                <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-red-900 mb-3">Troubleshooting</h3>
                  <div className="space-y-3 text-sm text-gray-700">
                    <div>
                      <p className="font-semibold text-gray-800 mb-1">Voice not working?</p>
                      <ul className="space-y-1 ml-4">
                        <li>• Check microphone permissions in browser settings</li>
                        <li>• Ensure you're using a supported browser</li>
                        <li>• Try refreshing the page</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 mb-1">Commands not recognized?</p>
                      <ul className="space-y-1 ml-4">
                        <li>• Speak more clearly and slowly</li>
                        <li>• Use exact product names from the list</li>
                        <li>• Reduce background noise</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-4 flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Need more help? Contact support or check documentation
              </p>
              <button
                onClick={() => setIsOpen(false)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VoiceCommandGuide;