import React from 'react';
import { Link } from 'react-router-dom';
import {
    Type,
    Mic,
    Upload,
    Layers,
    MessageSquare,
    Sparkles,
    ArrowRight,
    Globe,
    Zap,
    Shield
} from 'lucide-react';

const Home = () => {
    const features = [
        {
            icon: Type,
            title: 'Text Translation',
            description: 'Translate text instantly with emotion detection',
            link: '/text',
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: Upload,
            title: 'Audio Translation',
            description: 'Upload audio files and get translations',
            link: '/audio',
            color: 'from-purple-500 to-purple-600'
        },
        {
            icon: Mic,
            title: 'Voice Recording',
            description: 'Record your voice and translate in real-time',
            link: '/voice',
            color: 'from-pink-500 to-pink-600'
        },
        {
            icon: Layers,
            title: 'Batch Translation',
            description: 'Translate multiple texts at once',
            link: '/batch',
            color: 'from-green-500 to-green-600'
        },
        {
            icon: MessageSquare,
            title: 'Conversation Mode',
            description: 'Have bilingual conversations seamlessly',
            link: '/conversation',
            color: 'from-orange-500 to-orange-600'
        },
        {
            icon: Sparkles,
            title: 'Auto-Detect',
            description: 'Automatically detect source language',
            link: '/auto-detect',
            color: 'from-indigo-500 to-indigo-600'
        }
    ];

    const stats = [
        { label: 'Languages', value: '20+' },
        { label: 'Translations', value: '10K+' },
        { label: 'Users', value: '1K+' },
        { label: 'Accuracy', value: '99%' }
    ];

    const benefits = [
        {
            icon: Globe,
            title: '20+ Languages',
            description: 'Support for major world languages including Telugu, Hindi, and more'
        },
        {
            icon: Zap,
            title: 'Real-time Translation',
            description: 'Get instant translations with AI-powered accuracy'
        },
        {
            icon: Shield,
            title: 'Privacy First',
            description: 'Your data is processed securely and never stored'
        }
    ];

    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center py-12">
                <h1 className="text-5xl font-bold text-gray-900 mb-4">
                    Voice Translator
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                    Break language barriers with AI-powered translation
                </p>
                <div className="flex justify-center gap-4">
                    <Link to="/text" className="btn-primary px-8 py-3 text-lg">
                        Get Started
                    </Link>
                    <a href="#features" className="btn-secondary px-8 py-3 text-lg">
                        Learn More
                    </a>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="card text-center">
                        <p className="text-3xl font-bold text-primary-600 mb-2">{stat.value}</p>
                        <p className="text-gray-600">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Features */}
            <div id="features" className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 text-center">
                    Translation Modes
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <Link
                                key={index}
                                to={feature.link}
                                className="card-hover group"
                            >
                                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 mb-4">{feature.description}</p>
                                <div className="flex items-center text-primary-600 font-medium group-hover:gap-2 transition-all">
                                    Try it now
                                    <ArrowRight className="w-4 h-4 ml-1" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Benefits */}
            <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 text-center">
                    Why Choose Us
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <div key={index} className="card text-center">
                                <div className="flex justify-center mb-4">
                                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                                        <Icon className="w-8 h-8 text-primary-600" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-600">{benefit.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Home;
