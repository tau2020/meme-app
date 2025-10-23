
import React, { useState, useCallback } from 'react';
import { generateCaptions, editImage } from './services/geminiService';
import { ImageSelector } from './components/ImageSelector';
import { MemeCanvas } from './components/MemeCanvas';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { Tab } from './types';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [captions, setCaptions] = useState<string[]>([]);
  const [selectedCaption, setSelectedCaption] = useState<string>('TOP TEXT');
  const [bottomCaption, setBottomCaption] = useState<string>('BOTTOM TEXT');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.GENERATE);

  const handleImageSelect = (imageBase64: string) => {
    setSelectedImage(imageBase64);
    setCaptions([]);
    setSelectedCaption('TOP TEXT');
    setBottomCaption('BOTTOM TEXT');
    setError(null);
    setActiveTab(Tab.GENERATE);
  };

  const handleGenerateCaptions = useCallback(async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    setError(null);
    setCaptions([]);
    try {
      const result = await generateCaptions(selectedImage);
      setCaptions(result);
    } catch (err) {
      setError('Failed to generate captions. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedImage]);
  
  const handleImageEdit = useCallback(async (prompt: string) => {
    if (!selectedImage || !prompt) return;

    setIsLoading(true);
    setError(null);
    try {
      const newImageBase64 = await editImage(selectedImage, prompt);
      setSelectedImage(`data:image/png;base64,${newImageBase64}`);
      setCaptions([]); // Clear old captions as they may not be relevant
    } catch (err) {
      setError('Failed to edit the image. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-7xl mt-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col space-y-6">
            <ImageSelector onImageSelect={handleImageSelect} />
            {selectedImage && (
              <Controls
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                captions={captions}
                onCaptionSelect={setSelectedCaption}
                onGenerateCaptions={handleGenerateCaptions}
                onImageEdit={handleImageEdit}
                isLoading={isLoading}
                topCaption={selectedCaption}
                setTopCaption={setSelectedCaption}
                bottomCaption={bottomCaption}
                setBottomCaption={setBottomCaption}
              />
            )}
          </div>

          <div className="flex items-center justify-center bg-gray-800/50 rounded-lg p-4 min-h-[300px] lg:min-h-[500px]">
            <MemeCanvas 
              imageSrc={selectedImage} 
              topText={selectedCaption} 
              bottomText={bottomCaption} 
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
