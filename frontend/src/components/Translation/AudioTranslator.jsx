import React, { useState } from 'react';
import { Upload, FileAudio, Trash2, ArrowRight } from 'lucide-react';
import LanguageSelector from '../Common/LanguageSelector';
import AudioPlayer from '../Common/AudioPlayer';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import SuccessMessage from '../Common/SuccessMessage';
import useTranslation from '../../hooks/useTranslation';
import useLanguages from '../../hooks/useLanguages';
import { validateAudioFile, formatFileSize } from '../../utils/helpers';

const AudioTranslator = () => {
    const [audioFile, setAudioFile] = useState(null);
    const [sourceLang, setSourceLang] = useState('english');
    const [targetLang, setTargetLang] = useState('spanish');
    const [detectEmotion, setDetectEmotion] = useState(false);
    const [generateAudio, setGenerateAudio] = useState(true);
    const [successMsg, setSuccessMsg] = useState('');
    const [validationError, setValidationError] = useState('');

    const { languages } = useLanguages();
    const { loading, error, result, translateAudio } = useTranslation();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const validation = validateAudioFile(file);
        if (!validation.valid) {
            setValidationError(validation.error);
            setAudioFile(null);
            return;
        }

        setValidationError('');
        setAudioFile(file);
    };

    const handleRemoveFile = () => {
        setAudioFile(null);
        setValidationError('');
    };

    const handleTranslate = async () => {
        if (!audioFile) return;

        const formData = new FormData();
        formData.append('file', audioFile);
        formData.append('source_language', sourceLang);
        formData.append('target_language', targetLang);
        formData.append('detect_emotion', detectEmotion);
        formData.append('generate_audio', generateAudio);

        try {
            await translateAudio(formData);
            setSuccessMsg('Audio translated successfully!');
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            console.error('Audio translation failed:', err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Audio File Translation</h2>

                <ErrorMessage message={error || validationError} />
                <SuccessMessage message={successMsg} onClose={() => setSuccessMsg('')} />

                {/* Language Selectors */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <LanguageSelector
                        value={sourceLang}
                        onChange={setSourceLang}
                        languages={languages}
                        label="Source Language"
                    />

                    <div className="flex items-center justify-center">
                        <ArrowRight className="w-6 h-6 text-gray-400" />
                    </div>

                    <LanguageSelector
                        value={targetLang}
                        onChange={setTargetLang}
                        languages={languages}
                        label="Target Language"
                    />
                </div>

                {/* File Upload */}
                <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Upload Audio File
                    </label>

                    {!audioFile ? (
                        <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition-colors bg-gray-50 hover:bg-gray-100">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <Upload className="w-10 h-10 text-gray-400 mb-3" />
                                <p className="mb-2 text-sm text-gray-600">
                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">
                                    WAV, MP3, OGG, FLAC, M4A (MAX. 16MB)
                                </p>
                            </div>
                            <input
                                type="file"
                                className="hidden"
                                accept="audio/*"
                                onChange={handleFileChange}
                                disabled={loading}
                            />
                        </label>
                    ) : (
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-3">
                                <FileAudio className="w-8 h-8 text-primary-600" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{audioFile.name}</p>
                                    <p className="text-xs text-gray-500">{formatFileSize(audioFile.size)}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleRemoveFile}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                disabled={loading}
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Options */}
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

                {/* Translate Button */}
                <button
                    onClick={handleTranslate}
                    disabled={loading || !audioFile}
                    className="btn-primary w-full py-3 text-lg"
                >
                    {loading ? 'Translating...' : 'Translate Audio'}
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <div className="card">
                    <LoadingSpinner text="Processing audio file..." />
                </div>
            )}

            {/* Results */}
            {result && !loading && (
                <div className="card space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">Translation Result</h3>

                    {/* Original Text */}
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Transcribed Text:</p>
                        <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-gray-800">{result.original_text}</p>
                        </div>
                    </div>

                    {/* Translated Text */}
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Translated Text:</p>
                        <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
                            <p className="text-gray-900 font-medium">{result.translated_text}</p>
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

export default AudioTranslator;
