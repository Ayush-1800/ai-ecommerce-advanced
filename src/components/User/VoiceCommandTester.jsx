import React, { useState } from 'react';
import { Mic, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';

const VoiceCommandTester = ({ products }) => {
  const [testResults, setTestResults] = useState([]);

  const testCallbacks = {
    addToCart: (product, quantity = 1) => {
      setTestResults(prev => [...prev, { 
        type: 'success', 
        message: `✓ Added ${quantity}x ${product.name} to cart`,
        timestamp: new Date().toLocaleTimeString()
      }]);
    },
    search: (query) => {
      setTestResults(prev => [...prev, { 
        type: 'success', 
        message: `✓ Searched for: ${query}`,
        timestamp: new Date().toLocaleTimeString()
      }]);
    },
    changeCategory: (category) => {
      setTestResults(prev => [...prev, { 
        type: 'success', 
        message: `✓ Changed to category: ${category}`,
        timestamp: new Date().toLocaleTimeString()
      }]);
    },
    viewCart: () => {
      setTestResults(prev => [...prev, { 
        type: 'success', 
        message: '✓ Opened cart',
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
  };

  const {
    isListening,
    transcript,
    response,
    error,
    startListening,
    isSupported
  } = useVoiceAssistant(products, testCallbacks);

  const testCommands = [
    { text: 'Add wireless headphones to cart', category: 'Shopping' },
    { text: 'Search for milk', category: 'Search' },
    { text: 'Show electronics', category: 'Navigation' },
    { text: 'Show my cart', category: 'Cart' },
    { text: 'What do you recommend', category: 'Recommendations' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-3xl mx-auto mt-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Voice Command Tester</h2>
          <p className="text-gray-600 text-sm">Test the AI voice assistant</p>
        </div>
        <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
          isSupported 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {isSupported ? '✓ Supported' : '✗ Not Supported'}
        </div>
      </div>
      
      {!isSupported && (
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2">
            <AlertCircle className="text-red-600" size={20} />
            <p className="text-red-800 font-semibold">
              Voice recognition not supported in this browser
            </p>
          </div>
          <p className="text-red-700 text-sm mt-2">
            Please use Chrome, Edge, or Safari to test voice commands.
          </p>
        </div>
      )}

      <div className="mb-6">
        <button
          onClick={startListening}
          disabled={!isSupported || isListening}
          className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center gap-3 transition-all ${
            isListening 
              ? 'bg-red-500 text-white animate-pulse' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white disabled:bg-gray-300 disabled:cursor-not-allowed'
          }`}
        >
          <Mic size={24} />
          {isListening ? 'Listening... Click to stop' : 'Start Voice Command Test'}
        </button>
      </div>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Mic className="text-indigo-600" size={18} />
            Try These Commands:
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {testCommands.map((cmd, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 hover:border-indigo-300 transition">
                <div className="flex items-center justify-between">
                  <code className="text-sm text-gray-700">{cmd.text}</code>
                  <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                    {cmd.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {transcript && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <p className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <Mic size={16} />
              You said:
            </p>
            <p className="text-blue-700 font-medium">{transcript}</p>
          </div>
        )}

        {response && (
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
            <p className="font-semibold text-green-800 mb-2 flex items-center gap-2">
              <CheckCircle size={16} />
              AI Response:
            </p>
            <p className="text-green-700 font-medium">{response}</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
            <p className="font-semibold text-red-800 mb-2 flex items-center gap-2">
              <XCircle size={16} />
              Error:
            </p>
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {testResults.length > 0 && (
          <div className="border-t-2 border-gray-200 pt-4">
            <h3 className="font-semibold text-gray-800 mb-3">Test Results:</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {testResults.map((result, idx) => (
                <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">{result.message}</span>
                  </div>
                  <span className="text-xs text-gray-500">{result.timestamp}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setTestResults([])}
              className="mt-3 text-sm text-indigo-600 hover:text-indigo-700 font-semibold"
            >
              Clear Results
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceCommandTester;