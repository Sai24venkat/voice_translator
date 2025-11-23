import React from 'react';
import VoiceRecorder from '../components/Translation/VoiceRecorder';

const VoiceTranslation = () => {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Voice Recording Translation</h1>
                <p className="text-gray-600">
                    Record your voice directly and get real-time translation with audio output.
                </p>
            </div>
            <VoiceRecorder />
        </div>
    );
};

export default VoiceTranslation;
