import React from 'react';
import { Globe } from 'lucide-react';

const LanguageSelector = ({
    value,
    onChange,
    languages,
    label,
    showAutoDetect = false,
    disabled = false
}) => {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Globe className="w-4 h-4" />
                {label}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                className="input-field cursor-pointer"
            >
                {showAutoDetect && (
                    <option value="auto">🤖 Auto-detect</option>
                )}
                {languages.map((lang) => (
                    <option key={lang.code} value={lang.name.toLowerCase()}>
                        {lang.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default LanguageSelector;
