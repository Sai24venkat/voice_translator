import React from 'react';
import BatchTranslator from '../components/Translation/BatchTranslator';

const BatchTranslation = () => {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Batch Translation</h1>
                <p className="text-gray-600">
                    Translate multiple texts at once. Add up to 20 items and translate them all in one go.
                </p>
            </div>
            <BatchTranslator />
        </div>
    );
};

export default BatchTranslation;
