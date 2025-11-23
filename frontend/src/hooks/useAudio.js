import { useState, useRef } from 'react';
import audioService from '../services/audioService';

export const useAudio = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const audioRef = useRef(null);
    const recorderRef = useRef(null);
    const timerRef = useRef(null);

    const playAudio = (audioUrl) => {
        if (audioRef.current) {
            audioRef.current.pause();
        }

        const audio = audioService.playAudio(audioUrl);
        audioRef.current = audio;

        audio.onplay = () => setIsPlaying(true);
        audio.onended = () => setIsPlaying(false);
        audio.onerror = () => setIsPlaying(false);

        audio.play();
    };

    const stopAudio = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
        }
    };

    const startRecording = async () => {
        try {
            const recorder = await audioService.startRecording();
            recorderRef.current = recorder;
            recorder.mediaRecorder.start();
            setIsRecording(true);
            setRecordingTime(0);

            // Start timer
            timerRef.current = setInterval(() => {
                setRecordingTime((prev) => prev + 1);
            }, 1000);

            return recorder;
        } catch (error) {
            console.error('Failed to start recording:', error);
            throw error;
        }
    };

    const stopRecording = async () => {
        if (recorderRef.current) {
            clearInterval(timerRef.current);
            const audioFile = await recorderRef.current.stop();
            setIsRecording(false);
            setRecordingTime(0);
            return audioFile;
        }
    };

    const downloadAudio = async (audioUrl, filename) => {
        try {
            await audioService.downloadAudio(audioUrl, filename);
        } catch (error) {
            console.error('Download failed:', error);
            throw error;
        }
    };

    return {
        isPlaying,
        isRecording,
        recordingTime,
        playAudio,
        stopAudio,
        startRecording,
        stopRecording,
        downloadAudio,
    };
};

export default useAudio;
