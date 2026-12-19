import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import '@fontsource/inter-tight/latin-400.css';
import '@fontsource/inter-tight/latin-500.css';
import '@fontsource/inter-tight/latin-600.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles/global.css';

document.documentElement.classList.add('js');
createRoot(document.getElementById('root')).render(<App />);
