
import React from 'react';

interface EditControlsProps {
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const EditControls: React.FC<EditControlsProps> = ({ onUndo, onRedo, canUndo, canRedo }) => {
  return (
    <div className="flex items-center justify-center space-x-4">
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed disabled:text-gray-500 text-white font-medium text-sm rounded-lg shadow transition-colors duration-200"
        aria-label="Undo last edit"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l4-4m-4 4l4 4" />
        </svg>
        <span>Undo</span>
      </button>
      <button
        onClick={onRedo}
        disabled={!canRedo}
        className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed disabled:text-gray-500 text-white font-medium text-sm rounded-lg shadow transition-colors duration-200"
        aria-label="Redo last edit"
      >
        <span>Redo</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a8 8 0 00-8 8v2m18-10l-4-4m4 4l-4 4" />
        </svg>
      </button>
    </div>
  );
};
