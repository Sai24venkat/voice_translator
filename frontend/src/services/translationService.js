import api from './api';

export const translationService = {
    // Translate text
    translateText: async (data) => {
        try {
            const response = await api.post('/api/translate/text', data);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Translation failed');
        }
    },

    // Translate audio file
    translateAudio: async (formData) => {
        try {
            const response = await api.post('/api/translate/audio', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Audio translation failed');
        }
    },

    // Batch translate
    batchTranslate: async (items) => {
        try {
            const response = await api.post('/api/translate/batch', { items });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Batch translation failed');
        }
    },

    // Detect language
    detectLanguage: async (text) => {
        try {
            const response = await api.post('/api/detect-language', { text });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Language detection failed');
        }
    },

    // Get supported languages
    getLanguages: async () => {
        try {
            const response = await api.get('/languages');
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch languages');
        }
    },

    // Health check
    healthCheck: async () => {
        try {
            const response = await api.get('/health');
            return response.data;
        } catch (error) {
            throw new Error('Health check failed');
        }
    },
};

export default translationService;
