import React, { useState, useEffect } from 'react';
import { Mic, Square, ArrowRight } from 'lucide-react';
import LanguageSelector from '../Common/LanguageSelector';
import AudioPlayer from '../Common/AudioPlayer';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import SuccessMessage from '../Common/SuccessMessage';
import useTranslation from '../../hooks/useTranslation';
import useLanguages from '../../hooks/useLanguages';
import useAudio from '../../hooks/useAudio';

const VoiceRecorder = () => {
    const [sourceLang, setSourceLang] = useState('english');
    const [targetLang, setTargetLang] = useState('spanish');
    const [detectEmotion, setDetectEmotion] = useState(false);
    const [generateAudio, setGenerateAudio] = useState(true);
    const [successMsg, setSuccessMsg] = useState('');
    const [recordingError, setRecordingError] = useState('');

    const { languages } = useLanguages();
    const { loading, error, result, translateAudio } = useTranslation();
    const { isRecording, recordingTime, startRecording, stopRecording } = useAudio();

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleStartRecording = async () => {
        try {
            setRecordingError('');
            await startRecording();
        } catch (err) {
            setRecordingError(err.message);
        }
    };

    const handleStopRecording = async () => {
        try {
            const audioFile = await stopRecording();

            // Create FormData and upload
            const formData = new FormData();
            formData.append('file', audioFile);
            formData.append('source_language', sourceLang);
            formData.append('target_language', targetLang);
            formData.append('detect_emotion', detectEmotion);
            formData.append('generate_audio', generateAudio);

            await translateAudio(formData);
            setSuccessMsg('Voice translated successfully!');
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            console.error('Voice translation failed:', err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Voice Recording Translation</h2>

                <ErrorMessage message={error || recordingError} />
                <SuccessMessage message={successMsg} onClose={() => setSuccessMsg('')} />

                {/* Language Selectors */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <LanguageSelector
                        value={sourceLang}
                        onChange={setSourceLang}
                        languages={languages}
                        label="Source Language (Your Language)"
                        disabled={isRecording}
                    />

                    <div className="flex items-center justify-center">
                        <ArrowRight className="w-6 h-6 text-gray-400" />
                    </div>

                    <LanguageSelector
                        value={targetLang}
                        onChange={setTargetLang}
                        languages={languages}
                        label="Target Language"
                        disabled={isRecording}
                    />
                </div>

                {/* Recording Interface */}
                <div className="mb-6">
                    <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl border-2 border-primary-200">
                        {isRecording ? (
                            <>
                                <div className="relative">
                                    <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center animate-pulse-slow">
                                        <Mic className="w-12 h-12 text-white" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 rounded-full animate-pulse" />
                                </div>
                                <p className="text-2xl font-bold text-gray-900 mt-4">
                                    {formatTime(recordingTime)}
                                </p>
                                <p className="text-sm text-gray-600 mt-2">Recording in progress...</p>
                            </>
                        ) : (
                            <>
                                <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center">
                                    <Mic className="w-12 h-12 text-white" />
                                </div>
                                <p className="text-lg font-medium text-gray-900 mt-4">
                                    Ready to Record
                                </p>
                                <p className="text-sm text-gray-600 mt-2">
                                    Click the button below to start
                                </p>
                            </>
                        )}
                    </div>
                </div>

                {/* Options */}
                {!isRecording && (
                    <div className="flex flex-wrap gap-4 mb-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={detectEmotion}
                                onChange={(e) => setDetectEmotion(e.target.checked)}
                                className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                            />
                            <span className="text-sm text-gray-700">Detect Emotion</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={generateAudio}
                                onChange={(e) => setGenerateAudio(e.target.checked)}
                                className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                            />
                            <span className="text-sm text-gray-700">Generate Audio</span>
                        </label>
                    </div>
                )}

                {/* Record/Stop Button */}
                {isRecording ? (
                    <button
                        onClick={handleStopRecording}
                        className="w-full py-3 text-lg bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center justify-center gap-2"
                    >
                        <Square className="w-5 h-5 fill-current" />
                        Stop Recording
                    </button>
                ) : (
                    <button
                        onClick={handleStartRecording}
                        disabled={loading}
                        className="btn-primary w-full py-3 text-lg flex items-center justify-center gap-2"
                    >
                        <Mic className="w-5 h-5" />
                        Start Recording
                    </button>
                )}
            </div>

            {/* Loading */}
            {loading && (
                <div className="card">
                    <LoadingSpinner text="Processing your voice recording..." />
                </div>
            )}

            {/* Results */}
            {result && !loading && (
                <div className="card space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">Translation Result</h3>

                    {/* Original Text */}
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">What you said:</p>
                        <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-gray-800">{result.original_text}</p>
                        </div>
                    </div>

                    {/* Translated Text */}
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Translation:</p>
                        <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
                            <p className="text-gray-900 font-medium text-lg">{result.translated_text}</p>
                        </div>
                    </div>

                    {/* Emotion Info */}
                    {result.emotion && (
                        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm font-medium text-purple-900 mb-1">Emotion:</p>
                                    <p className="text-purple-700 capitalize">{result.emotion.label}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-purple-900 mb-1">Intensity:</p>
                                    <p className="text-purple-700">{(result.emotion.intensity * 100).toFixed(0)}%</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Audio Player */}
                    {result.audio_url && <AudioPlayer audioUrl={result.audio_url} />}
                </div>
            )}
        </div>
    );
};

export default VoiceRecorder;
