import React, { useState } from 'react';
import { Sparkles, ArrowRight, Copy, RefreshCw } from 'lucide-react';
import LanguageSelector from '../Common/LanguageSelector';
import AudioPlayer from '../Common/AudioPlayer';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import SuccessMessage from '../Common/SuccessMessage';
import useTranslation from '../../hooks/useTranslation';
import useLanguages from '../../hooks/useLanguages';
import { copyToClipboard } from '../../utils/helpers';

const AutoDetect = () => {
    const [inputText, setInputText] = useState('');
    const [targetLang, setTargetLang] = useState('spanish');
    const [detectedLang, setDetectedLang] = useState(null);
    const [generateAudio, setGenerateAudio] = useState(true);
    const [successMsg, setSuccessMsg] = useState('');

    const { languages } = useLanguages();
    const { loading, error, result, translateText, detectLanguage } = useTranslation();

    const handleDetectAndTranslate = async () => {
        if (!inputText.trim()) return;

        try {
            // First detect language
            const detection = await detectLanguage(inputText);
            setDetectedLang(detection.detected_language);

            // Then translate with detected language
            await translateText({
                text: inputText,
                source_language: detection.detected_language,
                target_language: targetLang,
                detect_emotion: false,
                generate_audio: generateAudio,
            });

            setSuccessMsg('Language detected and translated successfully!');
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            console.error('Auto-detect translation failed:', err);
        }
    };

    const handleCopy = async () => {
        if (result?.translated_text) {
            const success = await copyToClipboard(result.translated_text);
            if (success) {
                setSuccessMsg('Copied to clipboard!');
                setTimeout(() => setSuccessMsg(''), 2000);
            }
        }
    };

    const handleReset = () => {
        setInputText('');
        setDetectedLang(null);
        setSuccessMsg('');
    };

    return (
        <div className="space-y-6">
            <div className="card">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Auto-Detect Translation</h2>
                        <p className="text-sm text-gray-600">
                            Automatically detect source language and translate
                        </p>
                    </div>
                </div>

                <ErrorMessage message={error} />
                <SuccessMessage message={successMsg} onClose={() => setSuccessMsg('')} />

                {/* Language Detection Info */}
                {detectedLang && (
                    <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-5 h-5 text-indigo-600" />
                            <span className="font-semibold text-indigo-900">Language Detected!</span>
                        </div>
                        <p className="text-indigo-700 capitalize text-lg">
                            {detectedLang}
                        </p>
                    </div>
                )}

                {/* Target Language Selector */}
                <div className="mb-6">
                    <LanguageSelector
                        value={targetLang}
                        onChange={setTargetLang}
                        languages={languages}
                        label="Translate To"
                    />
                </div>

                {/* Input Text */}
                <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700 mb-2 block flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        Enter Text (Any Language)
                    </label>
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Type or paste text in any language..."
                        className="textarea-field h-40"
                        disabled={loading}
                    />
                    <div className="flex items-center justify-between mt-2">
                        <p className="text-xs text-gray-500">
                            {inputText.length} / 5000 characters
                        </p>
                        {inputText && (
                            <button
                                onClick={handleReset}
                                className="text-xs text-gray-600 hover:text-primary-600 flex items-center gap-1"
                            >
                                <RefreshCw className="w-3 h-3" />
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                {/* Options */}
                <div className="mb-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={generateAudio}
                            onChange={(e) => setGenerateAudio(e.target.checked)}
                            className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-700">Generate Audio Output</span>
                    </label>
                </div>

                {/* Detect & Translate Button */}
                <button
                    onClick={handleDetectAndTranslate}
                    disabled={loading || !inputText.trim()}
                    className="btn-primary w-full py-3 text-lg flex items-center justify-center gap-2"
                >
                    <Sparkles className="w-5 h-5" />
                    {loading ? 'Detecting & Translating...' : 'Detect & Translate'}
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <div className="card">
                    <LoadingSpinner text="Detecting language and translating..." />
                </div>
            )}

            {/* Results */}
            {result && !loading && detectedLang && (
                <div className="card space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">Translation Result</h3>

                    {/* Detection Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                            <p className="text-sm font-medium text-indigo-900 mb-1">Detected Language</p>
                            <p className="text-lg font-semibold text-indigo-700 capitalize">{detectedLang}</p>
                        </div>
                        <div className="flex items-center justify-center">
                            <ArrowRight className="w-6 h-6 text-gray-400" />
                        </div>
                        <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
                            <p className="text-sm font-medium text-primary-900 mb-1">Target Language</p>
                            <p className="text-lg font-semibold text-primary-700 capitalize">{targetLang}</p>
                        </div>
                    </div>

                    {/* Original Text */}
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">
                            Original Text ({detectedLang}):
                        </p>
                        <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-gray-800">{result.original_text}</p>
                        </div>
                    </div>

                    {/* Translated Text */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-medium text-gray-700">
                                Translated Text ({targetLang}):
                            </p>
                            <button
                                onClick={handleCopy}
                                className="text-gray-600 hover:text-primary-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                                title="Copy to clipboard"
                            >
                                <Copy className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
                            <p className="text-gray-900 font-medium text-lg">{result.translated_text}</p>
                        </div>
                    </div>

                    {/* Audio Player */}
                    {result.audio_url && <AudioPlayer audioUrl={result.audio_url} />}

                    {/* Success Info */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-sm text-green-800">
                            ✅ Successfully detected <strong className="capitalize">{detectedLang}</strong> and
                            translated to <strong className="capitalize">{targetLang}</strong>
                        </p>
                    </div>
                </div>
            )}

            {/* Example Languages */}
            <div className="card bg-gradient-to-br from-gray-50 to-gray-100">
                <h4 className="font-semibold text-gray-900 mb-3">Supported Scripts:</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Latin</p>
                        <p className="text-gray-600 text-xs">English, Spanish, French</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Arabic</p>
                        <p className="text-gray-600 text-xs">Arabic script</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Devanagari</p>
                        <p className="text-gray-600 text-xs">Hindi, Marathi</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Telugu</p>
                        <p className="text-gray-600 text-xs">Telugu script</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Chinese</p>
                        <p className="text-gray-600 text-xs">Hanzi characters</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Japanese</p>
                        <p className="text-gray-600 text-xs">Hiragana, Katakana</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Korean</p>
                        <p className="text-gray-600 text-xs">Hangul</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                        <p className="font-medium text-gray-900">Cyrillic</p>
                        <p className="text-gray-600 text-xs">Russian</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AutoDetect;
