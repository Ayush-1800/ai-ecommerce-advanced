// Voice Recognition Service using Web Speech API
class VoiceRecognitionService {
  constructor() {
    // Check browser support
    this.recognition = null;
    this.isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    
    if (this.isSupported) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.setupRecognition();
    }
  }

  setupRecognition() {
    // Configuration
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';
    this.recognition.maxAlternatives = 1;
  }

  startListening(onResult, onError) {
    if (!this.isSupported) {
      onError(new Error('Speech recognition not supported in this browser'));
      return;
    }

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      onResult({ transcript, confidence });
    };

    this.recognition.onerror = (event) => {
      onError(event.error);
    };

    this.recognition.onend = () => {
      console.log('Speech recognition ended');
    };

    try {
      this.recognition.start();
    } catch (error) {
      onError(error);
    }
  }

  stopListening() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  isRecognitionSupported() {
    return this.isSupported;
  }
}

export default new VoiceRecognitionService();