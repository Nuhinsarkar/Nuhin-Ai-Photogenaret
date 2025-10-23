
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
          AI Headshot Photographer
        </h1>
        <p className="text-center text-gray-400 mt-2">
          Transform your selfie into a professional headshot instantly.
        </p>
      </div>
    </header>
  );
};
