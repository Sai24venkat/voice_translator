import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Home,
    Type,
    Mic,
    Upload,
    Layers,
    MessageSquare,
    Sparkles,
    X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
    const location = useLocation();

    const menuItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/text', icon: Type, label: 'Text Translation' },
        { path: '/audio', icon: Upload, label: 'Audio Translation' },
        { path: '/voice', icon: Mic, label: 'Voice Recording' },
        { path: '/batch', icon: Layers, label: 'Batch Translation' },
        { path: '/conversation', icon: MessageSquare, label: 'Conversation' },
        { path: '/auto-detect', icon: Sparkles, label: 'Auto-Detect' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
            >
                <div className="flex flex-col h-full">
                    {/* Close button (mobile) */}
                    <div className="flex items-center justify-between p-4 lg:hidden">
                        <h2 className="font-semibold text-gray-900">Menu</h2>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Menu Items */}
                    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={onClose}
                                    className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                    ${isActive(item.path)
                                            ? 'bg-primary-50 text-primary-700 font-medium'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }
                  `}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Footer */}
                    <div className="p-4 border-t border-gray-200">
                        <div className="text-xs text-gray-500 text-center">
                            <p>Voice Translator v1.0</p>
                            <p className="mt-1">Powered by Deepgram & Gemini</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
