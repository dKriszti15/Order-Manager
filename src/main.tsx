// eslint-disable-next-line import/no-unresolved
import { registerSW } from 'virtual:pwa-register';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import './i18n';

registerSW();

createRoot(document.getElementById('root')!).render(<App />);
