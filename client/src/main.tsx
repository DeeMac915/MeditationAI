console.log('main.tsx: Starting main.tsx file load');

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

console.log('main.tsx: All imports completed successfully');
console.log('main.tsx: App component imported:', typeof App);
console.log('main.tsx: React imported:', typeof React);
console.log('main.tsx: ReactDOM imported:', typeof ReactDOM);

console.log('main.tsx: Creating root element');
const rootElement = document.getElementById('root');
console.log('main.tsx: Root element found:', !!rootElement);

if (!rootElement) {
  console.error('main.tsx: Root element not found!');
} else {
  console.log('main.tsx: Creating React root');
  const root = ReactDOM.createRoot(rootElement);
  
  console.log('main.tsx: Rendering App component');
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
  console.log('main.tsx: App component rendered successfully');
}

console.log('main.tsx: File loading completed');