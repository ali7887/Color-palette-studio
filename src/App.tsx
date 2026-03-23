// src/App.tsx — کامل بازنویسی کن

import { useAppStore } from './store/appStore';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { PaletteGenerator } from './components/PaletteGenerator/PaletteGenerator';
import { GradientBuilder } from './components/GradientBuilder/GradientBuilder';
import styles from './App.module.css';

function App() {
  const { state } = useAppStore();

  const renderView = () => {
    switch (state.currentView) {
      case 'palette':
        return <PaletteGenerator />;
      case 'gradient':
        return <GradientBuilder />;
      default:
        return <PaletteGenerator />;
    }
  };

  return (
    <div className={styles.appShell}>
      {/* Sidebar — ستون چپ ثابت */}
      <aside className={styles.sidebar}>
        <Sidebar />
      </aside>

      {/* Right Panel — هدر + محتوا */}
      <div className={styles.mainPanel}>
        <Header />
        <main className={styles.mainContent}>
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;
