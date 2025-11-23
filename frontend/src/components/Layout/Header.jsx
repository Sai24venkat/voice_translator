import React from 'react';
import { Link } from 'react-router-dom';
import { Languages, Menu } from 'lucide-react';

const Header = ({ onMenuClick }) => {
    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center">
                            <Languages className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">
                                Voice Translator
                            </h1>
                            <p className="text-xs text-gray-500">20+ Languages</p>
                        </div>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <Menu className="w-6 h-6 text-gray-600" />
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-6">
                        <Link
                            to="/"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            to="/text"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Text
                        </Link>
                        <Link
                            to="/audio"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Audio
                        </Link>
                        <Link
                            to="/voice"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Voice
                        </Link>
                        <Link
                            to="/batch"
                            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                        >
                            Batch
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
