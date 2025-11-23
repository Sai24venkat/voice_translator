import React from 'react';
import AutoDetect from '../components/Translation/AutoDetect';

const AutoDetectPage = () => {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Auto-Detect Translation</h1>
                <p className="text-gray-600">
                    Paste text in any language and let AI automatically detect and translate it for you.
                </p>
            </div>
            <AutoDetect />
        </div>
    );
};

export default AutoDetectPage;
