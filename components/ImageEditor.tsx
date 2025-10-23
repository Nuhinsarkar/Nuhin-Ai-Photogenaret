
import React, { useState } from 'react';

interface ImageEditorProps {
  isEditing: boolean;
  onEditSubmit: (prompt: string) => void;
}

const quickFilters = [
  { name: 'Vintage', prompt: 'Apply a warm, faded vintage filter to the image, with slightly desaturated colors and a soft focus.' },
  { name: 'B & W', prompt: 'Convert the image to a high-contrast, dramatic black and white.' },
  { name: 'Sepia', prompt: 'Apply a classic, warm sepia tone to the image for an antique look.' },
  { name: 'Vibrant', prompt: 'Enhance the colors to be more vibrant and saturated, making the image pop.' },
];

export const ImageEditor: React.FC<ImageEditorProps> = ({ isEditing, onEditSubmit }) => {
  const [prompt, setPrompt] = useState('');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onEditSubmit(prompt);
      setPrompt(''); // Clear prompt after submission
    }
  };

  const handleFilterClick = (filterPrompt: string) => {
    onEditSubmit(filterPrompt);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-md font-semibold text-gray-300 mb-3">Quick Filters</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {quickFilters.map((filter) => (
            <button
              key={filter.name}
              onClick={() => handleFilterClick(filter.prompt)}
              disabled={isEditing}
              className="p-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed disabled:text-gray-500 text-white font-medium text-sm rounded-lg shadow transition-colors duration-200"
            >
              {filter.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-gray-700" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-gray-900 px-3 text-sm font-medium text-gray-500">OR</span>
        </div>
      </div>

      <div>
        <h3 className="text-md font-semibold text-gray-300 mb-3">Custom Edit</h3>
        <form onSubmit={handleCustomSubmit} className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Make it black and white', 'Change background to a beach'"
            className="w-full p-3 bg-gray-800 border-2 border-gray-600 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
            rows={3}
            disabled={isEditing}
            aria-label="Image editing prompt"
          />
          <button
            type="submit"
            disabled={isEditing || !prompt.trim()}
            className="w-full bg-teal-500 hover:bg-teal-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-300"
          >
            {isEditing ? 'Applying...' : 'Apply Custom Edit'}
          </button>
        </form>
      </div>
    </div>
  );
};
