
import React from 'react';
import { MEME_TEMPLATES } from '../constants';

interface ImageSelectorProps {
  onImageSelect: (imageBase64: string) => void;
}

const toBase64 = (url: string): Promise<string> =>
  fetch(url)
    .then(response => response.blob())
    .then(blob => new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    }));

export const ImageSelector: React.FC<ImageSelectorProps> = ({ onImageSelect }) => {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (typeof e.target?.result === 'string') {
          onImageSelect(e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTemplateSelect = async (url: string) => {
    try {
      // Use a proxy for CORS issues if needed, but for imgflip it's usually fine.
      const base64 = await toBase64(`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`);
      onImageSelect(base64);
    } catch (error) {
      console.error("Error fetching template:", error);
      alert("Could not load the selected template. Please try another one.");
    }
  };
  
  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4 text-gray-200">1. Choose an Image</h2>
      <div className="flex items-center justify-center w-full">
        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/></svg>
                <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            </div>
            <input id="dropzone-file" type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
        </label>
      </div>
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-300 mb-3">Or pick a template:</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {MEME_TEMPLATES.map(template => (
            <button key={template.id} onClick={() => handleTemplateSelect(template.url)} className="rounded-md overflow-hidden transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500">
              <img src={template.url} alt={template.name} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
