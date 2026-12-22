import { renderToString } from 'react-dom/server';
import App from './App';

export { headTags } from './seo';
export const render = () => renderToString(<App />);
