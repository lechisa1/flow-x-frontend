import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// @ts-ignore: CSS side-effect import without type declarations
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);