import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AccessibilitySettings, FontSizeOption } from '../types';
import { playSound } from '../utils/sound';
import { speakText, stopSpeech, isSpeechAvailable } from '../utils/speech';

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSetting: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  resetSettings: () => void;
  playUiSound: (type: 'click' | 'correct' | 'tryAgain' | 'badge' | 'hint' | 'roomComplete') => void;
  speak: (text: string) => void;
  stopVoice: () => void;
  isSpeaking: boolean;
  liveMessage: string;
  announce: (message: string) => void;
  toggleHighContrast: () => void;
  toggleSpeech: () => void;
  setFontSize: (size: FontSizeOption) => void;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontSize: 'base',
  highContrast: false,
  reducedMotion: false,
  simplifiedInterface: false,
  speechEnabled: false,
  speechRate: 1.0,
  soundEffects: true
};

const STORAGE_KEY = 'guardioes_memoria_a11y_v1';

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore write errors
    }

    // Apply high contrast class to body
    if (settings.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }

    // Apply reduced motion class to body
    if (settings.reducedMotion) {
      document.documentElement.classList.add('reduced-motion');
    } else {
      document.documentElement.classList.remove('reduced-motion');
    }
  }, [settings]);

  const updateSetting = useCallback(<K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => {
    stopSpeech();
    setIsSpeaking(false);
    setSettings(DEFAULT_SETTINGS);
    setLiveMessage('Configurações de acessibilidade restauradas para o padrão.');
  }, []);

  const playUiSound = useCallback((type: 'click' | 'correct' | 'tryAgain' | 'badge' | 'hint' | 'roomComplete') => {
    playSound(type, settings.soundEffects);
  }, [settings.soundEffects]);

  const announce = useCallback((message: string) => {
    setLiveMessage(message);
    if (settings.speechEnabled) {
      speakText(
        message, 
        settings.speechRate, 
        () => setIsSpeaking(true), 
        () => setIsSpeaking(false), 
        () => setIsSpeaking(false)
      );
    }
  }, [settings.speechEnabled, settings.speechRate]);

  const speak = useCallback((text: string) => {
    if (!isSpeechAvailable()) return;
    speakText(
      text, 
      settings.speechRate, 
      () => setIsSpeaking(true), 
      () => setIsSpeaking(false), 
      () => setIsSpeaking(false)
    );
  }, [settings.speechRate]);

  const stopVoice = useCallback(() => {
    stopSpeech();
    setIsSpeaking(false);
  }, []);

  const toggleHighContrast = useCallback(() => {
    setSettings(prev => {
      const next = !prev.highContrast;
      announce(next ? 'Modo de alto contraste ativado.' : 'Modo de alto contraste desativado.');
      return { ...prev, highContrast: next };
    });
  }, [announce]);

  const toggleSpeech = useCallback(() => {
    setSettings(prev => {
      const next = !prev.speechEnabled;
      if (!next) {
        stopSpeech();
        setIsSpeaking(false);
      }
      return { ...prev, speechEnabled: next };
    });
  }, []);

  const setFontSize = useCallback((size: FontSizeOption) => {
    updateSetting('fontSize', size);
    announce(`Tamanho do texto alterado para ${size}.`);
  }, [updateSetting, announce]);

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        updateSetting,
        resetSettings,
        playUiSound,
        speak,
        stopVoice,
        isSpeaking,
        liveMessage,
        announce,
        toggleHighContrast,
        toggleSpeech,
        setFontSize
      }}
    >
      {/* Hidden screen reader live announcement region */}
      <div 
        id="a11y-live-region"
        aria-live="polite" 
        aria-atomic="true" 
        className="sr-only"
      >
        {liveMessage}
      </div>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
