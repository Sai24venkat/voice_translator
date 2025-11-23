import React, { useState } from 'react';
import { ArrowRight, Copy, Download, Volume2 } from 'lucide-react';
import LanguageSelector from '../Common/LanguageSelector';
import AudioPlayer from '../Common/AudioPlayer';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import SuccessMessage from '../Common/SuccessMessage';
import useTranslation from '../../hooks/useTranslation';
import useLanguages from '../../hooks/useLanguages';
import { copyToClipboard, downloadTextFile } from '../../utils/helpers';

const TextTranslator = () => {
    const [inputText, setInputText] = useState('');
    const [sourceLang, setSourceLang] = useState('english');
    const [targetLang, setTargetLang] = useState('spanish');
    const [detectEmotion, setDetectEmotion] = useState(false);
    const [generateAudio, setGenerateAudio] = useState(true);
    const [successMsg, setSuccessMsg] = useState('');

    const { languages } = useLanguages();
    const { loading, error, result, translateText } = useTranslation();

    const handleTranslate = async () => {
        if (!inputText.trim()) {
            return;
        }

        try {
            await translateText({
                text: inputText,
                source_language: sourceLang,
                target_language: targetLang,
                detect_emotion: detectEmotion,
                generate_audio: generateAudio,
            });
            setSuccessMsg('Translation completed successfully!');
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            console.error('Translation failed:', err);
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

    const handleDownload = () => {
        if (result?.translated_text) {
            downloadTextFile(result.translated_text, 'translation.txt');
        }
    };

    return (
        <div className="space-y-6">
            <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Text Translation</h2>

                <ErrorMessage message={error} />
                <SuccessMessage message={successMsg} onClose={() => setSuccessMsg('')} />

                {/* Language Selectors */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <LanguageSelector
                        value={sourceLang}
                        onChange={setSourceLang}
                        languages={languages}
                        label="Source Language"
                        showAutoDetect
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

                {/* Input Text */}
                <div className="mb-6">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Text to Translate
                    </label>
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Enter text to translate..."
                        className="textarea-field h-40"
                        disabled={loading}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        {inputText.length} / 5000 characters
                    </p>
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
                        <span className="text-sm text-gray-700 flex items-center gap-1">
                            <Volume2 className="w-4 h-4" />
                            Generate Audio
                        </span>
                    </label>
                </div>

                {/* Translate Button */}
                <button
                    onClick={handleTranslate}
                    disabled={loading || !inputText.trim()}
                    className="btn-primary w-full py-3 text-lg"
                >
                    {loading ? 'Translating...' : 'Translate'}
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <div className="card">
                    <LoadingSpinner text="Translating your text..." />
                </div>
            )}

            {/* Results */}
            {result && !loading && (
                <div className="card space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">Translation Result</h3>

                    {/* Original Text */}
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Original Text:</p>
                        <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-gray-800">{result.original_text}</p>
                        </div>
                    </div>

                    {/* Translated Text */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-medium text-gray-700">Translated Text:</p>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleCopy}
                                    className="text-gray-600 hover:text-primary-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                                    title="Copy to clipboard"
                                >
                                    <Copy className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={handleDownload}
                                    className="text-gray-600 hover:text-primary-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                                    title="Download as text file"
                                >
                                    <Download className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
                            <p className="text-gray-900 font-medium">{result.translated_text}</p>
                        </div>
                    </div>

                    {/* Emotion Info */}
                    {result.emotion && (
                        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                            <p className="text-sm font-medium text-purple-900 mb-1">
                                Detected Emotion:
                            </p>
                            <p className="text-purple-700 capitalize">{result.emotion.label}</p>
                        </div>
                    )}

                    {/* Audio Player */}
                    {result.audio_url && <AudioPlayer audioUrl={result.audio_url} />}
                </div>
            )}
        </div>
    );
};

export default TextTranslator;
