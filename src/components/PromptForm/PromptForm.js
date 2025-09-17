import React, { useState } from 'react';
import { useGenerator } from '../../context/GeneratorContext';
import styles from './PromptForm.module.css';

export const PromptForm = () => {
  const { generateImage, loading, error } = useGenerator();
  const [localPrompt, setLocalPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    setLocalPrompt('');
    generateImage(localPrompt);
  };

  return (
    <div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <textarea
          className={styles.textarea}
          placeholder="Describe the image you want to generate..."
          value={localPrompt}
          onChange={(e) => setLocalPrompt(e.target.value)}
          disabled={loading}
          rows={2}
          maxLength={200}
        />
        <button className={styles.button} type="submit" disabled={!!loading}>
          Generate
        </button>
      </form>
      {error ? <div className={styles.error}>{error}</div> : null}
    </div>
  );
};


