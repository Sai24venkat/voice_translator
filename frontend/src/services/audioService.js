import { API_BASE_URL } from '../utils/constants';

export const audioService = {
    // Play audio from URL
    playAudio: (audioUrl) => {
        const audio = new Audio(`${API_BASE_URL}${audioUrl}`);
        return audio;
    },

    // Download audio file
    downloadAudio: async (audioUrl, filename = 'translation.mp3') => {
        try {
            const response = await fetch(`${API_BASE_URL}${audioUrl}`);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            throw error;
        }
    },

    // Record audio from microphone
    startRecording: async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            const chunks = [];

            mediaRecorder.ondataavailable = (e) => {
                chunks.push(e.data);
            };

            return {
                mediaRecorder,
                chunks,
                stream,
                stop: () => {
                    return new Promise((resolve) => {
                        mediaRecorder.onstop = () => {
                            const blob = new Blob(chunks, { type: 'audio/wav' });
                            const audioFile = new File([blob], 'recording.wav', { type: 'audio/wav' });
                            stream.getTracks().forEach(track => track.stop());
                            resolve(audioFile);
                        };
                        mediaRecorder.stop();
                    });
                }
            };
        } catch (error) {
            console.error('Recording failed:', error);
            throw new Error('Microphone access denied or not available');
        }
    },
};

export default audioService;
