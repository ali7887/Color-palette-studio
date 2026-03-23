import React from 'react';
import { Layout } from './components/Layout/Layout';
import { PaletteGenerator } from './components/PaletteGenerator/PaletteGenerator';
import { GradientBuilder } from './components/GradientBuilder/GradientBuilder';
import { AccessibilityPanel } from './components/AccessibilityPanel/AccessibilityPanel';
import { PreviewTheater } from './components/PreviewTheater/PreviewTheater';
import { ExportPanel } from './components/ExportPanel/ExportPanel';
import { PaletteVault } from './components/PaletteVault/PaletteVault';
import { useAppStore } from './store/appStore';

const ViewRouter: React.FC = () => {
  const { state } = useAppStore();

  switch (state.currentView) {
    case 'palette':
      return <PaletteGenerator />;
    case 'gradient':
      return <GradientBuilder />;
    case 'accessibility':
      return <AccessibilityPanel />;
    case 'preview':
      return <PreviewTheater />;
    case 'export':
      return <ExportPanel />;
    case 'vault':
      return <PaletteVault />;
    default:
      return <PaletteGenerator />;
  }
};

const App: React.FC = () => {
  return (
    <Layout>
      <ViewRouter />
    </Layout>
  );
};

export default App;
