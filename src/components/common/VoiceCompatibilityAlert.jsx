import React from 'react';
import { AlertTriangle, Chrome, Globe } from 'lucide-react';

const VoiceCompatibilityAlert = () => {
  const isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

  if (isSupported) return null;

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-r-lg shadow-md">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertTriangle className="h-6 w-6 text-yellow-400" />
        </div>
        <div className="ml-4 flex-1">
          <h3 className="text-sm font-bold text-yellow-800 mb-2">
            Voice Assistant Not Available
          </h3>
          <p className="text-sm text-yellow-700 mb-3">
            Your browser doesn't support speech recognition. The voice assistant feature requires a modern browser.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Chrome size={16} className="text-yellow-600" />
              <span className="text-yellow-800 font-semibold">Recommended:</span>
            </div>
            <div className="flex gap-3 text-yellow-700">
              <span>• Chrome</span>
              <span>• Edge</span>
              <span>• Safari</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceCompatibilityAlert;