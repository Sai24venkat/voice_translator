import React from 'react';
import ConversationMode from '../components/Translation/ConversationMode';

const ConversationModePage = () => {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Conversation Mode</h1>
                <p className="text-gray-600">
                    Have a bilingual conversation. Messages automatically switch languages between speakers.
                </p>
            </div>
            <ConversationMode />
        </div>
    );
};

export default ConversationModePage;
