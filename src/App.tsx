// src/App.tsx
import { useAppStore } from './store/appStore';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { PaletteGenerator } from './components/PaletteGenerator/PaletteGenerator';
import { GradientBuilder } from './components/GradientBuilder/GradientBuilder';
import { WCAGAnalyzer } from './components/WCAGAnalyzer/WCAGAnalyzer';
import { UIPreview } from './components/UIPreview/UIPreview';
import { ExportPanel } from './components/ExportPanel/ExportPanel';
import { PaletteVault } from './components/PaletteVault/PaletteVault';
import styles from './App.module.css';

function App() {
  const { state } = useAppStore();

  const renderView = () => {
    switch (state.currentView) {
      case 'palette':
        return <PaletteGenerator />;
      case 'gradient':
        return <GradientBuilder />;
      case 'contrast':
        return <WCAGAnalyzer />;
      case 'preview':
        return <UIPreview />;
      case 'export':
        return <ExportPanel />;
      case 'vault':
        return <PaletteVault />;
      default:
        return <PaletteGenerator />;
    }
  };

  return (
    <div className={styles.appShell}>
      <aside className={styles.sidebar}>
        <Sidebar />
      </aside>
      <div className={styles.mainPanel}>
        <Header />
        <main className={styles.content}>
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;
