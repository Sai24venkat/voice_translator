import { useState, useEffect } from 'react';
import translationService from '../services/translationService';
import { SUPPORTED_LANGUAGES } from '../utils/constants';

export const useLanguages = () => {
    const [languages, setLanguages] = useState(SUPPORTED_LANGUAGES);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchLanguages();
    }, []);

    const fetchLanguages = async () => {
        setLoading(true);
        try {
            const response = await translationService.getLanguages();
            if (response.languages) {
                setLanguages(response.languages);
            }
        } catch (err) {
            setError(err.message);
            // Fallback to default languages
            setLanguages(SUPPORTED_LANGUAGES);
        } finally {
            setLoading(false);
        }
    };

    return { languages, loading, error };
};

export default useLanguages;
