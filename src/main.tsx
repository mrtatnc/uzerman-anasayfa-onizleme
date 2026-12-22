import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/mona-sans/wdth.css';
import './styles.css';
import App from './App';
import { alwaysAnimate } from './motion';

alwaysAnimate();

const root = document.getElementById('root')!;
// Derlenmiş sayfada HTML hazır gelir, geliştirme sunucusunda boştur.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
