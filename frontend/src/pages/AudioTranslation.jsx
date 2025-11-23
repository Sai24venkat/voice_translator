import React from 'react';
import AudioTranslator from '../components/Translation/AudioTranslator';

const AudioTranslation = () => {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Audio File Translation</h1>
                <p className="text-gray-600">
                    Upload audio files (WAV, MP3, OGG, FLAC, M4A) and get instant translations with transcription.
                </p>
            </div>
            <AudioTranslator />
        </div>
    );
};

export default AudioTranslation;
