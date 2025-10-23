
import React from 'react';
import { Tab } from '../types';

interface ControlsProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  captions: string[];
  onCaptionSelect: (caption: string) => void;
  onGenerateCaptions: () => void;
  onImageEdit: (prompt: string) => void;
  isLoading: boolean;
  topCaption: string;
  setTopCaption: (caption: string) => void;
  bottomCaption: string;
  setBottomCaption: (caption: string) => void;
}

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`w-full py-2.5 text-sm font-medium leading-5 text-center rounded-lg transition-colors
      ${active ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:bg-white/10 hover:text-white'}
      focus:outline-none focus:ring-2 ring-offset-2 ring-offset-gray-800 ring-white ring-opacity-60`}
  >
    {children}
  </button>
);

export const Controls: React.FC<ControlsProps> = ({
  activeTab,
  setActiveTab,
  captions,
  onCaptionSelect,
  onGenerateCaptions,
  onImageEdit,
  isLoading,
  topCaption,
  setTopCaption,
  bottomCaption,
  setBottomCaption,
}) => {

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const prompt = formData.get('edit-prompt') as string;
    onImageEdit(prompt);
  }

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4 text-gray-200">2. Add Your Touch</h2>

      <div className="flex space-x-1 rounded-xl bg-gray-700 p-1 mb-4">
        <TabButton active={activeTab === Tab.GENERATE} onClick={() => setActiveTab(Tab.GENERATE)}>Magic Captions</TabButton>
        <TabButton active={activeTab === Tab.EDIT} onClick={() => setActiveTab(Tab.EDIT)}>Magic Edit</TabButton>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <input type="text" value={topCaption} onChange={e => setTopCaption(e.target.value)} placeholder="Top Text" className="w-full bg-gray-700 text-white border-gray-600 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500" />
        <input type="text" value={bottomCaption} onChange={e => setBottomCaption(e.target.value)} placeholder="Bottom Text" className="w-full bg-gray-700 text-white border-gray-600 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500" />
      </div>

      {activeTab === Tab.GENERATE && (
        <div>
          <button
            onClick={onGenerateCaptions}
            disabled={isLoading}
            className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Thinking...' : '✨ Generate Magic Captions'}
          </button>
          {captions.length > 0 && (
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-gray-300 mb-2">Suggestions (click to apply):</h3>
              <div className="flex flex-col space-y-2">
                {captions.map((caption, index) => (
                  <button
                    key={index}
                    onClick={() => onCaptionSelect(caption)}
                    className="text-left p-3 bg-gray-700 rounded-md hover:bg-gray-600 transition-colors"
                  >
                    {caption}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === Tab.EDIT && (
        <form onSubmit={handleEditSubmit}>
            <p className="text-sm text-gray-400 mb-2">Describe your edit (e.g., "add a pirate hat", "make it black and white").</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                name="edit-prompt"
                type="text" 
                placeholder="Enter edit instruction..." 
                className="flex-grow bg-gray-700 text-white border-gray-600 rounded-md p-3 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-purple-600 text-white font-bold py-3 px-6 rounded-md hover:bg-purple-700 transition-colors disabled:bg-purple-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Editing...' : 'Apply Edit'}
              </button>
            </div>
        </form>
      )}
    </div>
  );
};
