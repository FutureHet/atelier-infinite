import { GalleryShell } from './components/GalleryShell';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

export function App() {
  useKeyboardShortcuts();
  return <GalleryShell />;
}

export default App;
