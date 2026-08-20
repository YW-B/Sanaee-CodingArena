/**
 * src/main.jsx — React entry point
 *
 * Mounts the App into #root and imports our global Tailwind stylesheet.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
