import React from 'react';
import { Heart, Github, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 mt-auto">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                        Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by Pandu
                    </p>

                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-primary-600 transition-colors"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                        <a
                            href="mailto:contact@example.com"
                            className="text-gray-600 hover:text-primary-600 transition-colors"
                        >
                            <Mail className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
