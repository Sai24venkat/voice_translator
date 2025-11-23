import React, { useState } from 'react';
import { MessageSquare, Send, RotateCcw, Download, User, Bot } from 'lucide-react';
import LanguageSelector from '../Common/LanguageSelector';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import useTranslation from '../../hooks/useTranslation';
import useLanguages from '../../hooks/useLanguages';

const ConversationMode = () => {
    const [langA, setLangA] = useState('english');
    const [langB, setLangB] = useState('spanish');
    const [currentMessage, setCurrentMessage] = useState('');
    const [currentTurn, setCurrentTurn] = useState('a'); // 'a' or 'b'
    const [conversation, setConversation] = useState([]);

    const { languages } = useLanguages();
    const { loading, error, translateText } = useTranslation();

    const getCurrentSource = () => currentTurn === 'a' ? langA : langB;
    const getCurrentTarget = () => currentTurn === 'a' ? langB : langA;
    const getSpeaker = () => currentTurn === 'a' ? 'You' : 'Other Person';

    const handleSendMessage = async () => {
        if (!currentMessage.trim() || loading) return;

        const sourceLang = getCurrentSource();
        const targetLang = getCurrentTarget();

        try {
            const result = await translateText({
                text: currentMessage,
                source_language: sourceLang,
                target_language: targetLang,
                detect_emotion: false,
                generate_audio: false,
            });

            // Add to conversation history
            const newEntry = {
                id: Date.now(),
                speaker: getSpeaker(),
                sourceLang,
                targetLang,
                original: currentMessage,
                translated: result.translated_text,
                timestamp: new Date().toLocaleTimeString(),
            };

            setConversation([...conversation, newEntry]);
            setCurrentMessage('');

            // Switch turn
            setCurrentTurn(currentTurn === 'a' ? 'b' : 'a');
        } catch (err) {
            console.error('Translation failed:', err);
        }
    };

    const handleSwitchLanguages = () => {
        const temp = langA;
        setLangA(langB);
        setLangB(temp);
        setCurrentTurn('a');
    };

    const handleReset = () => {
        setConversation([]);
        setCurrentMessage('');
        setCurrentTurn('a');
    };

    const exportConversation = () => {
        const text = conversation.map((entry, index) =>
            `[${index + 1}] ${entry.speaker} (${entry.sourceLang}):\n` +
            `Original: ${entry.original}\n` +
            `Translation (${entry.targetLang}): ${entry.translated}\n` +
            `Time: ${entry.timestamp}\n\n`
        ).join('');

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `conversation-${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            {/* Settings */}
            <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Conversation Mode</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <LanguageSelector
                        value={langA}
                        onChange={setLangA}
                        languages={languages}
                        label="Your Language"
                        disabled={loading || conversation.length > 0}
                    />

                    <div className="flex items-center justify-center">
                        <button
                            onClick={handleSwitchLanguages}
                            disabled={loading || conversation.length > 0}
                            className="btn-secondary flex items-center gap-2"
                            title="Switch languages"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Switch
                        </button>
                    </div>

                    <LanguageSelector
                        value={langB}
                        onChange={setLangB}
                        languages={languages}
                        label="Other Person's Language"
                        disabled={loading || conversation.length > 0}
                    />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900">
                        💬 <strong>Current turn:</strong> {getSpeaker()} ({getCurrentSource().toUpperCase()})
                    </p>
                    <p className="text-sm text-blue-700 mt-1">
                        Your message will be translated to {getCurrentTarget().toUpperCase()}
                    </p>
                </div>
            </div>

            {/* Conversation Display */}
            {conversation.length > 0 && (
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">
                            Conversation ({conversation.length} messages)
                        </h3>
                        <div className="flex gap-2">
                            <button
                                onClick={exportConversation}
                                className="btn-secondary text-sm flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" />
                                Export
                            </button>
                            <button
                                onClick={handleReset}
                                className="btn-secondary text-sm flex items-center gap-2"
                                disabled={loading}
                            >
                                <RotateCcw className="w-4 h-4" />
                                Reset
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {conversation.map((entry, index) => (
                            <div
                                key={entry.id}
                                className={`p-4 rounded-lg border-2 ${entry.speaker === 'You'
                                        ? 'bg-primary-50 border-primary-200 ml-8'
                                        : 'bg-gray-50 border-gray-200 mr-8'
                                    }`}
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    {entry.speaker === 'You' ? (
                                        <User className="w-4 h-4 text-primary-600" />
                                    ) : (
                                        <Bot className="w-4 h-4 text-gray-600" />
                                    )}
                                    <span className="font-semibold text-sm text-gray-900">
                                        {entry.speaker}
                                    </span>
                                    <span className="text-xs text-gray-500 ml-auto">
                                        {entry.timestamp}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <div>
                                        <p className="text-xs text-gray-600 mb-1">
                                            {entry.sourceLang.toUpperCase()}:
                                        </p>
                                        <p className="text-gray-900">{entry.original}</p>
                                    </div>
                                    <div className="pt-2 border-t border-gray-200">
                                        <p className="text-xs text-gray-600 mb-1">
                                            {entry.targetLang.toUpperCase()}:
                                        </p>
                                        <p className="text-gray-900 font-medium">{entry.translated}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Message Input */}
            <div className="card">
                <ErrorMessage message={error} />

                {loading && (
                    <div className="mb-4">
                        <LoadingSpinner size="small" text="Translating..." />
                    </div>
                )}

                <div className="flex gap-3">
                    <div className="flex-1">
                        <textarea
                            value={currentMessage}
                            onChange={(e) => setCurrentMessage(e.target.value)}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSendMessage();
                                }
                            }}
                            placeholder={`Type your message in ${getCurrentSource()}... (Press Enter to send)`}
                            className="textarea-field h-24 resize-none"
                            disabled={loading}
                        />
                    </div>

                    <button
                        onClick={handleSendMessage}
                        disabled={loading || !currentMessage.trim()}
                        className="btn-primary h-24 px-6 flex flex-col items-center justify-center gap-2"
                    >
                        <Send className="w-5 h-5" />
                        <span className="text-sm">Send</span>
                    </button>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                    Press Enter to send • Shift + Enter for new line
                </p>
            </div>

            {/* Empty State */}
            {conversation.length === 0 && !loading && (
                <div className="card text-center py-12">
                    <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Start Your Conversation
                    </h3>
                    <p className="text-gray-600">
                        Type your first message above to begin a bilingual conversation
                    </p>
                </div>
            )}
        </div>
    );
};

export default ConversationMode;
