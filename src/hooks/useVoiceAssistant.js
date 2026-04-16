import { useState, useCallback, useEffect } from 'react';
import voiceRecognitionService from '../services/nlp/voiceRecognitionService.js';
import commandProcessor from '../services/nlp/commandProcessor.js';
import speechSynthesis from '../services/nlp/speechSynthesis.js';

export const useVoiceAssistant = (products, callbacks) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    commandProcessor.setProducts(products);
    commandProcessor.setCallbacks(callbacks);
  }, [products, callbacks]);

  const startListening = useCallback(() => {
    if (!voiceRecognitionService.isRecognitionSupported()) {
      setError('Voice recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    setIsListening(true);
    setTranscript('Listening...');
    setError(null);
    setResponse('');

    voiceRecognitionService.startListening(
      async (result) => {
        setTranscript(result.transcript);
        setIsListening(false);
        
        try {
          const processedResult = await commandProcessor.processCommand(result.transcript);
          console.log('Processed result:', processedResult);
          console.log('Setting response to:', processedResult.response);
          console.log('Full result object:', {
            intent: processedResult.intent,
            quantity: processedResult.result.quantity,
            product: processedResult.result.product?.name,
            success: processedResult.result.success
          });
          setResponse(processedResult.response);
          
          // Speak the response
          speechSynthesis.speak(processedResult.response);
          
          // Clear after 5 seconds
          setTimeout(() => {
            console.log('Clearing transcript and response');
            setTranscript('');
            setResponse('');
          }, 5000);
        } catch (err) {
          setError('Failed to process command: ' + err.message);
          console.error('Command processing error:', err);
        }
      },
      (err) => {
        setIsListening(false);
        setError(`Voice recognition error: ${err}`);
        console.error('Speech recognition error:', err);
      }
    );
  }, []);

  const stopListening = useCallback(() => {
    voiceRecognitionService.stopListening();
    speechSynthesis.stop();
    setIsListening(false);
  }, []);

  return {
    isListening,
    transcript,
    response,
    error,
    startListening,
    stopListening,
    isSupported: voiceRecognitionService.isRecognitionSupported()
  };
};