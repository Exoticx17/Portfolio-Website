import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const enableStrictMode = false;
const root = ReactDOM.createRoot(document.getElementById('root'));

if (enableStrictMode) {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  root.render(<App />);
}