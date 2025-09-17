import React from 'react';
import styles from './App.module.css';
import { GeneratorProvider } from './context';
import { PromptForm, ImageDisplay, HistoryAccordion } from './components';

function App() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <GeneratorProvider>
          <div className={styles.title}>AI Image Generator</div>
          <div className={styles.columns}>
            <div className={styles.leftCol}>
              <PromptForm />
            </div>
            <div className={styles.rightCol}>
              <ImageDisplay />
            </div>
          </div>
          <HistoryAccordion />
        </GeneratorProvider>
      </main>
    </div>
  );
}

export default App;
