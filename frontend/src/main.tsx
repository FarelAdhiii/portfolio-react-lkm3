import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
// @ts-expect-error CSS side-effect imports are handled by the bundler.
import './styles/global.css';
// @ts-expect-error CSS side-effect imports are handled by the bundler.
import './styles/themes/light.css';
// @ts-expect-error CSS side-effect imports are handled by the bundler.
import './styles/themes/dark.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);