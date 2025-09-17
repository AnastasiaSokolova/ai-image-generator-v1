import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const GeneratorContext = createContext(null);

export const GeneratorProvider = ({ children }) => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [currentCreatedAt, setCurrentCreatedAt] = useState('');

  const generateImage = useCallback(async (inputPrompt) => {
    const trimmed = (inputPrompt || '').trim();
    setError('');
    if (trimmed.length < 3) {
      setError('Please enter at least 3 characters.');
      return;
    }

    setLoading(true);
    setPrompt(trimmed);

    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      const seed = encodeURIComponent(`${trimmed}-${Date.now()}`);
      const url = `https://picsum.photos/seed/${seed}/800/500`;
      setImageUrl(url);
      const createdAt = new Date().toISOString();
      setCurrentCreatedAt(createdAt);
      setHistory((prev) => [
        { id: Date.now(), prompt: trimmed, url, createdAt },
        ...prev,
      ]);
    } catch (e) {
      setError('Failed to generate image. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const selectFromHistory = useCallback((itemId) => {
    setError('');
    setLoading(false);
    setHistory((prev) => prev);
    const item = history.find((h) => h.id === itemId);
    if (item) {
      setPrompt(item.prompt);
      setImageUrl(item.url);
      setCurrentCreatedAt(item.createdAt || '');
    }
  }, [history]);

  const removeFromHistory = useCallback((itemId) => {
    setHistory((prev) => prev.filter((h) => h.id !== itemId));
    const removed = history.find((h) => h.id === itemId);
    if (removed && removed.url === imageUrl) {
      setImageUrl('');
      setPrompt('');
      setCurrentCreatedAt('');
    }
  }, [history, imageUrl]);

  const value = useMemo(() => ({
    prompt,
    setPrompt,
    imageUrl,
    loading,
    error,
    history,
    generateImage,
    selectFromHistory,
    removeFromHistory,
    currentCreatedAt,
  }), [prompt, imageUrl, loading, error, history, generateImage, selectFromHistory, removeFromHistory, currentCreatedAt]);

  return (
    <GeneratorContext.Provider value={value}>{children}</GeneratorContext.Provider>
  );
};

export const useGenerator = () => useContext(GeneratorContext);


