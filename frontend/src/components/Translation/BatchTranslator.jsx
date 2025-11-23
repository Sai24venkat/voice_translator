import React, { useState } from 'react';
import { Plus, Trash2, Languages, CheckCircle, XCircle } from 'lucide-react';
import LanguageSelector from '../Common/LanguageSelector';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import SuccessMessage from '../Common/SuccessMessage';
import useTranslation from '../../hooks/useTranslation';
import useLanguages from '../../hooks/useLanguages';

const BatchTranslator = () => {
    const [items, setItems] = useState([
        { id: 1, text: '', source_language: 'english', target_language: 'spanish' }
    ]);
    const [successMsg, setSuccessMsg] = useState('');

    const { languages } = useLanguages();
    const { loading, error, result, batchTranslate } = useTranslation();

    const addItem = () => {
        const newItem = {
            id: Date.now(),
            text: '',
            source_language: 'english',
            target_language: 'spanish'
        };
        setItems([...items, newItem]);
    };

    const removeItem = (id) => {
        if (items.length > 1) {
            setItems(items.filter(item => item.id !== id));
        }
    };

    const updateItem = (id, field, value) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ));
    };

    const handleBatchTranslate = async () => {
        const validItems = items.filter(item => item.text.trim());

        if (validItems.length === 0) {
            return;
        }

        try {
            await batchTranslate(validItems);
            setSuccessMsg(`Successfully translated ${validItems.length} items!`);
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            console.error('Batch translation failed:', err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Batch Translation</h2>
                    <button
                        onClick={addItem}
                        disabled={loading || items.length >= 20}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Item
                    </button>
                </div>

                <ErrorMessage message={error} />
                <SuccessMessage message={successMsg} onClose={() => setSuccessMsg('')} />

                {/* Batch Items */}
                <div className="space-y-4 mb-6">
                    {items.map((item, index) => (
                        <div key={item.id} className="card-hover border-2 border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="font-semibold text-gray-900">Item {index + 1}</h3>
                                <button
                                    onClick={() => removeItem(item.id)}
                                    disabled={loading || items.length === 1}
                                    className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors disabled:opacity-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <textarea
                                    value={item.text}
                                    onChange={(e) => updateItem(item.id, 'text', e.target.value)}
                                    placeholder="Enter text to translate..."
                                    className="textarea-field h-24"
                                    disabled={loading}
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <LanguageSelector
                                        value={item.source_language}
                                        onChange={(value) => updateItem(item.id, 'source_language', value)}
                                        languages={languages}
                                        label="From"
                                        showAutoDetect
                                        disabled={loading}
                                    />
                                    <LanguageSelector
                                        value={item.target_language}
                                        onChange={(value) => updateItem(item.id, 'target_language', value)}
                                        languages={languages}
                                        label="To"
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-sm text-gray-600 mb-4">
                    {items.filter(i => i.text.trim()).length} / {items.length} items ready • Maximum 20 items
                </p>

                {/* Translate Button */}
                <button
                    onClick={handleBatchTranslate}
                    disabled={loading || items.filter(i => i.text.trim()).length === 0}
                    className="btn-primary w-full py-3 text-lg flex items-center justify-center gap-2"
                >
                    <Languages className="w-5 h-5" />
                    {loading ? 'Translating...' : 'Translate All'}
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <div className="card">
                    <LoadingSpinner text="Processing batch translation..." />
                </div>
            )}

            {/* Results */}
            {result && !loading && (
                <div className="card">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Batch Results</h3>

                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                                <p className="text-3xl font-bold text-green-600">{result.successful}</p>
                                <p className="text-sm text-gray-600">Successful</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-red-600">{result.total - result.successful}</p>
                                <p className="text-sm text-gray-600">Failed</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {result.results.map((item, index) => (
                            <div
                                key={index}
                                className={`p-4 rounded-lg border-2 ${item.success
                                        ? 'bg-green-50 border-green-200'
                                        : 'bg-red-50 border-red-200'
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    {item.success ? (
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                    ) : (
                                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                    )}

                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-900 mb-1">
                                            Item {item.index + 1}
                                        </p>

                                        {item.success ? (
                                            <>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    Original: {item.original_text}
                                                </p>
                                                <p className="text-sm font-medium text-gray-900">
                                                    Translation: {item.translated_text}
                                                </p>
                                            </>
                                        ) : (
                                            <p className="text-sm text-red-700">
                                                Error: {item.error}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default BatchTranslator;
