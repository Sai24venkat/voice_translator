export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const SUPPORTED_LANGUAGES = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'zh-CN', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'te', name: 'Telugu' },
    { code: 'nl', name: 'Dutch' },
    { code: 'pl', name: 'Polish' },
    { code: 'tr', name: 'Turkish' },
    { code: 'sv', name: 'Swedish' },
    { code: 'bn', name: 'Bengali' },
    { code: 'ta', name: 'Tamil' },
    { code: 'mr', name: 'Marathi' },
];

export const TRANSLATION_MODES = {
    TEXT: 'text',
    AUDIO: 'audio',
    VOICE: 'voice',
    BATCH: 'batch',
    CONVERSATION: 'conversation',
    AUTO_DETECT: 'auto-detect'
};

export const MAX_FILE_SIZE = 16 * 1024 * 1024; // 16MB
export const ALLOWED_AUDIO_FORMATS = ['.wav', '.mp3', '.ogg', '.flac', '.m4a'];

export const EMOTIONS = [
    'neutral', 'joy', 'sadness', 'anger', 'fear', 'surprise', 'disgust'
];
