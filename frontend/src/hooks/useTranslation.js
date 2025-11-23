import { useState } from 'react';
import translationService from '../services/translationService';

export const useTranslation = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [result, setResult] = useState(null);

    const translateText = async (data) => {
        setLoading(true);
        setError(null);
        try {
            const response = await translationService.translateText(data);
            setResult(response);
            return response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const translateAudio = async (formData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await translationService.translateAudio(formData);
            setResult(response);
            return response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const batchTranslate = async (items) => {
        setLoading(true);
        setError(null);
        try {
            const response = await translationService.batchTranslate(items);
            setResult(response);
            return response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const detectLanguage = async (text) => {
        setLoading(true);
        setError(null);
        try {
            const response = await translationService.detectLanguage(text);
            return response;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setLoading(false);
        setError(null);
        setResult(null);
    };

    return {
        loading,
        error,
        result,
        translateText,
        translateAudio,
        batchTranslate,
        detectLanguage,
        reset,
    };
};

export default useTranslation;
