import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Ensure the file extension is correct
import './index.css'; // You'll need to create this file for global styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);