
import React from 'react';

interface MemeCanvasProps {
  imageSrc: string | null;
  topText: string;
  bottomText: string;
  isLoading: boolean;
  error: string | null;
}

const memeTextStyle: React.CSSProperties = {
  fontFamily: "'Impact', 'Arial Black', sans-serif",
  textTransform: 'uppercase',
  color: 'white',
  textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 0px 0 #000, -2px 0px 0 #000, 0px 2px 0 #000, 0px -2px 0 #000',
  letterSpacing: '1px',
  wordBreak: 'break-word',
  textAlign: 'center',
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '90%',
  padding: '0 5px',
};

const Spinner: React.FC = () => (
  <svg className="animate-spin h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);


export const MemeCanvas: React.FC<MemeCanvasProps> = ({ imageSrc, topText, bottomText, isLoading, error }) => {
  return (
    <div className="w-full max-w-xl aspect-square relative flex items-center justify-center">
      {imageSrc ? (
        <>
          <img src={imageSrc} alt="Meme preview" className="max-w-full max-h-full object-contain rounded-md" />
          <div style={{...memeTextStyle, top: '5%', fontSize: '2.5rem' }}>{topText}</div>
          <div style={{...memeTextStyle, bottom: '5%', fontSize: '2.5rem' }}>{bottomText}</div>
          {isLoading && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-md">
              <Spinner />
            </div>
          )}
        </>
      ) : (
        <div className="text-gray-400 text-center">
          <p>Your masterpiece will appear here.</p>
          <p>Start by uploading an image or choosing a template.</p>
        </div>
      )}
      {error && <div className="absolute bottom-4 bg-red-500/80 text-white p-3 rounded-md">{error}</div>}
    </div>
  );
};
