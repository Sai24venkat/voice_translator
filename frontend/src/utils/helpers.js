export const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

export const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

export const getLanguageName = (code) => {
    const languages = {
        'en': 'English',
        'es': 'Spanish',
        'fr': 'French',
        'de': 'German',
        'te': 'Telugu',
        // Add more as needed
    };
    return languages[code] || code;
};

export const validateAudioFile = (file) => {
    const maxSize = 16 * 1024 * 1024; // 16MB
    const allowedTypes = ['audio/wav', 'audio/mpeg', 'audio/ogg', 'audio/flac', 'audio/mp4'];

    if (file.size > maxSize) {
        return { valid: false, error: 'File size exceeds 16MB limit' };
    }

    if (!allowedTypes.includes(file.type)) {
        return { valid: false, error: 'Invalid file format. Allowed: WAV, MP3, OGG, FLAC, M4A' };
    }

    return { valid: true };
};

export const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
};

export const downloadTextFile = (text, filename = 'translation.txt') => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
};
