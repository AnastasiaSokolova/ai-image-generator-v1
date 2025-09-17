import React, { useState } from 'react';
import { useGenerator } from '../../context/GeneratorContext';
import styles from './HistoryAccordion.module.css';

export const HistoryAccordion = () => {
  const { history, selectFromHistory, removeFromHistory } = useGenerator();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header} onClick={() => setOpen((v) => !v)}>
        <div className={styles.title}>Generation History ({history.length})</div>
        <div>{open ? '▴' : '▾'}</div>
      </div>
      <div className={`${styles.content} ${open ? styles.contentOpen : ''}`}>
        {!history.length ? (
          <div className={styles.empty}>No generations yet. Your creations will appear here.</div>
        ) : (
          <div className={styles.scroller}>
            {history.map((item) => (
              <div key={item.id} className={styles.thumb} title={item.prompt}>
                <button
                  className={styles.deleteBtn}
                  aria-label="Remove from history"
                  onClick={(e) => { e.stopPropagation(); removeFromHistory(item.id); }}
                >
                  ✕
                </button>
                <button
                  className={styles.thumb}
                  title={item.prompt}
                  onClick={() => selectFromHistory(item.id)}
                >
                  <img className={styles.thumbImg} src={item.url} alt={item.prompt} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


