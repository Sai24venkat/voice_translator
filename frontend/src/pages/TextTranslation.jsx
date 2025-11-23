import React from 'react';
import TextTranslator from '../components/Translation/TextTranslator';

const TextTranslation = () => {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Text Translation</h1>
                <p className="text-gray-600">
                    Translate text between 20+ languages with optional emotion detection and audio generation.
                </p>
            </div>
            <TextTranslator />
        </div>
    );
};

export default TextTranslation;
