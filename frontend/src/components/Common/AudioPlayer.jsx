import React from 'react';
import { Play, Pause, Download, Volume2 } from 'lucide-react';
import useAudio from '../../hooks/useAudio';

const AudioPlayer = ({ audioUrl, filename = 'translation.mp3' }) => {
    const { isPlaying, playAudio, stopAudio, downloadAudio } = useAudio();

    if (!audioUrl) return null;

    const handlePlayPause = () => {
        if (isPlaying) {
            stopAudio();
        } else {
            playAudio(audioUrl);
        }
    };

    const handleDownload = () => {
        downloadAudio(audioUrl, filename);
    };

    return (
        <div className="card bg-gradient-to-r from-primary-50 to-accent-50 border-primary-200">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 flex-1">
                    <Volume2 className="w-5 h-5 text-primary-600" />
                    <span className="text-sm font-medium text-gray-700">
                        Translated Audio
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handlePlayPause}
                        className="btn-primary flex items-center gap-2"
                    >
                        {isPlaying ? (
                            <>
                                <Pause className="w-4 h-4" />
                                Pause
                            </>
                        ) : (
                            <>
                                <Play className="w-4 h-4" />
                                Play
                            </>
                        )}
                    </button>

                    <button
                        onClick={handleDownload}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <Download className="w-4 h-4" />
                        Download
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AudioPlayer;
