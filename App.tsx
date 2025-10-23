
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { ImageDisplay } from './components/ImageDisplay';
import { ImageEditor } from './components/ImageEditor';
import { EditControls } from './components/EditControls';
import { generateHeadshot, editHeadshot } from './services/geminiService';
import type { Style } from './types';

const App: React.FC = () => {
  const [selfie, setSelfie] = useState<File | null>(null);
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<Style | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const currentImage = history[currentIndex] || null;

  const handleImageUpload = (file: File) => {
    setSelfie(file);
    setSelfiePreview(URL.createObjectURL(file));
    setHistory([]);
    setCurrentIndex(-1);
    setError(null);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!selfie || !selectedStyle) {
      setError("Please upload a selfie and select a style first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setHistory([]);
    setCurrentIndex(-1);

    try {
      const fullPrompt = `Generate a generic professional headshot of this person. Style: ${selectedStyle.prompt}`;
      const image = await generateHeadshot(selfie, fullPrompt);
      setHistory([image]);
      setCurrentIndex(0);
    } catch (err) {
      console.error(err);
      setError("Failed to generate headshot. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [selfie, selectedStyle]);

  const handleEditSubmit = useCallback(async (prompt: string) => {
    if (!currentImage) {
      setError("Cannot edit without a generated headshot. Please generate one first.");
      return;
    }

    setIsEditing(true);
    setError(null);

    try {
      const image = await editHeadshot(currentImage, prompt);
      const newHistory = history.slice(0, currentIndex + 1);
      newHistory.push(image);
      setHistory(newHistory);
      setCurrentIndex(newHistory.length - 1);
    } catch (err)
      {
      console.error(err);
      setError("Failed to apply the edit. Please try a different prompt.");
    } finally {
      setIsEditing(false);
    }
  }, [currentImage, history, currentIndex]);

  const handleUndo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleRedo = () => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleDownload = () => {
    if (!currentImage) return;
    const link = document.createElement('a');
    link.href = currentImage;
    link.download = 'ai-headshot.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          <div className="flex flex-col space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">1. Upload Your Selfie</h2>
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>

            {selfiePreview && (
              <div>
                <h2 className="text-2xl font-semibold text-cyan-400 mb-4">2. Choose Your Style</h2>
                <StyleSelector onStyleSelect={setSelectedStyle} selectedStyle={selectedStyle} />
              </div>
            )}
            
            {selfie && selectedStyle && (
               <button
                  onClick={handleGenerateClick}
                  disabled={isLoading || isEditing}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-300"
                >
                  {isLoading ? 'Generating...' : '3. Generate Headshot'}
                </button>
            )}

            {currentImage && !isLoading && (
              <div className="pt-8 border-t border-gray-700 space-y-6">
                 <h2 className="text-2xl font-semibold text-cyan-400">4. Refine Your Headshot</h2>
                 <EditControls onUndo={handleUndo} onRedo={handleRedo} canUndo={canUndo} canRedo={canRedo} />
                 <p className="text-gray-400 text-sm">Use text or quick filters to make changes. You can undo/redo any edits.</p>
                 <ImageEditor onEditSubmit={handleEditSubmit} isEditing={isEditing} />
              </div>
            )}
          </div>
          
          <div className="flex flex-col items-center">
             <h2 className="text-2xl font-semibold text-cyan-400 mb-4 md:text-center w-full">Your Professional Headshot</h2>
             <ImageDisplay
                selfiePreview={selfiePreview}
                generatedHeadshot={currentImage}
                isLoading={isLoading}
                isEditing={isEditing}
                error={error}
              />
              {currentImage && !isLoading && !isEditing && (
                <button
                  onClick={handleDownload}
                  className="mt-6 w-full max-w-sm bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
                >
                  Download Headshot
                </button>
              )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
