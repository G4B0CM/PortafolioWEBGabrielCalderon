import { hydrateRoot, createRoot } from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './theme/noir.css';
import './styles.css';
import App from './App.jsx';

const root = document.getElementById('root');
// En producción el HTML ya viene prerenderizado; en desarrollo el contenedor está vacío.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
