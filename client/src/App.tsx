console.log('App.tsx: Starting App.tsx file load');

import React from 'react';

console.log('App.tsx: React imported successfully');

try {
  console.log('App.tsx: Attempting to import Layout component');
  const Layout = await import('./components/Layout');
  console.log('App.tsx: Layout component imported successfully:', typeof Layout.default);
} catch (error) {
  console.error('App.tsx: Failed to import Layout component:', error);
  console.error('App.tsx: Error details:', {
    name: error.name,
    message: error.message,
    stack: error.stack
  });
}

import Layout from './components/Layout';

console.log('App.tsx: All imports completed successfully');

export default function App() {
  console.log('App.tsx: App component function called');
  console.log('App.tsx: Layout component type:', typeof Layout);
  
  try {
    console.log('App.tsx: Rendering Layout component');
    return <Layout />;
  } catch (error) {
    console.error('App.tsx: Error rendering Layout component:', error);
    return <div>Error loading application</div>;
  }
}

console.log('App.tsx: App component exported, file loading completed');