import React from 'react';
import { useGenerator } from '../../context/GeneratorContext';
import styles from './ImageDisplay.module.css';
import { Spinner } from '../../icons';

export const ImageDisplay = () => {
  const { imageUrl, prompt, loading, currentCreatedAt } = useGenerator();

  const renderContent = () => {
    if (loading) return <Spinner width={75} height={38} />;
    if (imageUrl) {
      return (
        <div className={styles.imageWrap}>
          <img className={styles.img} src={imageUrl} alt={prompt || 'Generated'} />
          <div className={styles.overlay}>
            {prompt ? <div className={styles.overlayPrompt} title={prompt}>{prompt}</div> : null}
            {currentCreatedAt ? (
              <div className={styles.overlayDate}>{new Date(currentCreatedAt).toLocaleString()}</div>
            ) : null}
          </div>
        </div>
      );
    }
    return (
      <div className={styles.placeholder}>
        Your generated image will appear here.
      </div>
    );
  };

  return (
    <div className={styles.container} aria-busy={loading}>
      {renderContent()}
    </div>
  );
};


