
import React from 'react';

interface ImageDisplayProps {
  selfiePreview: string | null;
  generatedHeadshot: string | null;
  isLoading: boolean;
  isEditing: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC<{text: string}> = ({ text }) => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cyan-500"></div>
    <p className="text-lg text-cyan-300">{text}</p>
    <p className="text-sm text-gray-400">This may take a moment.</p>
  </div>
);

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center text-gray-500">
    <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
    <h3 className="text-lg font-semibold">Your Result Will Appear Here</h3>
    <p className="text-sm">Follow the steps to create your new headshot.</p>
  </div>
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ selfiePreview, generatedHeadshot, isLoading, isEditing, error }) => {
  const showSpinner = isLoading || isEditing;
  const spinnerText = isEditing ? 'Applying your edit...' : 'Generating your headshot...';
  
  return (
    <div className="w-full aspect-square bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center p-4 relative overflow-hidden">
      {showSpinner && (
        <div className="absolute inset-0 bg-gray-900/80 flex items-center justify-center z-20">
          <LoadingSpinner text={spinnerText} />
        </div>
      )}

      {error && (
        <div className="text-center text-red-400 z-10 p-4">
          <p className="font-semibold">An Error Occurred</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {!showSpinner && !error && (
        <>
          {generatedHeadshot ? (
            <img src={generatedHeadshot} alt="Generated Headshot" className="w-full h-full object-contain rounded-md" />
          ) : selfiePreview ? (
            <img src={selfiePreview} alt="Selfie Preview" className="w-full h-full object-contain rounded-md opacity-50" />
          ) : (
            <Placeholder />
          )}
        </>
      )}
    </div>
  );
};
