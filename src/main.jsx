import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './styles.css';
import App from './App.jsx';
import { AppProvider } from './lib/store.jsx';
import { guard } from './lib/guard.js';
import { fx } from './lib/fx.js';

guard();
fx();
createRoot(document.getElementById('root')).render(<AppProvider><App /></AppProvider>);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
