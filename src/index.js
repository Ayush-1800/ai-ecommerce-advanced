import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import reportWebVitals from './reportWebVitals.js';

// Find the root container and fail fast with a helpful message if missing.
const container = document.getElementById('root');
if (!container) {
	throw new Error('Root element with id "root" not found. Make sure there is an element with id="root" in public/index.html');
}

const root = ReactDOM.createRoot(container);

root.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
);

// Optional: measure performance (send results to analytics endpoint)
// Learn more: https://bit.ly/CRA-vitals
reportWebVitals();