// src/components/ExportPanel/ExportPanel.tsx
import { useState } from 'react';
import { useAppStore } from '../../store/appStore';
import styles from './ExportPanel.module.css';

export const ExportPanel = () => {
  const { state } = useAppStore();
  const [format, setFormat] = useState<'css' | 'json'>('css');

  const generateCSS = () => {
    let css = ':root {\n';
    state.activePalette?.colors.forEach((c, i) => {
      css += `  --color-${i + 1}: ${c.hex};\n`;
    });
    css += '}';
    return css;
  };

  const generateJSON = () => {
    return JSON.stringify({
      colors: state.activePalette?.colors.map(c => c.hex)
    }, null, 2);
  };

  const code = format === 'css' ? generateCSS() : generateJSON();

  return (
    <div className={styles.export}>
      <h1>Export Palette</h1>
      
      <div className={styles.formats}>
        <button onClick={() => setFormat('css')}>CSS</button>
        <button onClick={() => setFormat('json')}>JSON</button>
      </div>

      <pre className={styles.code}><code>{code}</code></pre>
      <button onClick={() => navigator.clipboard.writeText(code)}>
        Copy to Clipboard
      </button>
    </div>
  );
};
