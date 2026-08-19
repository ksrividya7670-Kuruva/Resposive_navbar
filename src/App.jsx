import React from 'react';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow px-5 py-6 sm:px-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Responsive Navbar Demo</h1>
          <p className="text-gray-600 mb-4">
            This page demonstrates a fully responsive navbar built with React and Tailwind CSS.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><strong>Desktop:</strong> Horizontal navbar with Logo, four menu items, and a "Create Account" button.</li>
            <li><strong>Tablet:</strong> Full-width green background menu with an "X" close icon. Menu items remain horizontal.</li>
            <li><strong>Mobile:</strong> Full-screen green vertical menu with centered items and "Create Account" at the bottom.</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;
