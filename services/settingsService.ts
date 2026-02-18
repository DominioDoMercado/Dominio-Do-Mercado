
import { HOME_VIDEO_URL } from '../constants';

const SETTINGS_KEY = 'dominio_mercado_settings';

interface AppSettings {
  homeVideoUrl: string;
}

const defaultSettings: AppSettings = {
  homeVideoUrl: HOME_VIDEO_URL
};

export const getSettings = (): AppSettings => {
  const stored = localStorage.getItem(SETTINGS_KEY);
  if (!stored) {
    return defaultSettings;
  }
  return JSON.parse(stored);
};

export const saveSettings = (settings: AppSettings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

// Helper to convert any YouTube link to Embed format
export const convertToEmbedUrl = (url: string): string => {
  if (!url) return '';
  
  // Already an embed?
  if (url.includes('youtube.com/embed/')) return url;

  // Extract Video ID
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);

  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }

  return url; // Return original if regex fails (user might have pasted direct link)
};
