/**
 * Web Speech API text-to-speech utility for narration and accessibility.
 */

let currentUtterance: SpeechSynthesisUtterance | null = null;

export const isSpeechAvailable = (): boolean => {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
};

export const stopSpeech = () => {
  if (isSpeechAvailable()) {
    try {
      window.speechSynthesis.cancel();
      currentUtterance = null;
    } catch {
      // Ignore cancel errors
    }
  }
};

export const speakText = (
  text: string, 
  rate = 1.0, 
  onStart?: () => void, 
  onEnd?: () => void, 
  onError?: () => void
) => {
  if (!isSpeechAvailable()) {
    if (onError) onError();
    return;
  }

  try {
    stopSpeech();

    const cleanText = text.replace(/<[^>]*>/g, '').trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'pt-BR';
    utterance.rate = Math.max(0.7, Math.min(rate, 1.6));
    utterance.pitch = 1.0;

    // Try finding pt-BR voice
    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(v => v.lang.includes('pt-BR') || v.lang.includes('pt_BR') || v.lang.startsWith('pt'));
    if (ptVoice) {
      utterance.voice = ptVoice;
    }

    utterance.onstart = () => {
      if (onStart) onStart();
    };

    utterance.onend = () => {
      currentUtterance = null;
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      currentUtterance = null;
      if (onError) onError();
    };

    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } catch {
    if (onError) onError();
  }
};
