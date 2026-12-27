import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.tsx';

import { OverlayProvider } from './components/ImagOverlay.tsx';

// tidy the URL before the router reads it:
// - old links looked like /#/art, so send them to /art
// - github pages serves folders as /art/, so drop the trailing slash
function cleanUrl() {
  const { pathname, search, hash } = window.location;

  if (hash.startsWith('#/')) {
    window.history.replaceState(null, '', hash.replace(/^#[\\/]+/, '/'));
  } else if (/.\/+$/.test(pathname)) {
    window.history.replaceState(null, '', pathname.replace(/\/+$/, '') + search + hash);
  }
}
cleanUrl();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <OverlayProvider>
        <App />
      </OverlayProvider>
    </BrowserRouter>
  </StrictMode>,
);
