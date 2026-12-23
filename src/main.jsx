import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css'; // before App, so page stylesheets can build on it
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
