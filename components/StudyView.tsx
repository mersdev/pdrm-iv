import React from 'react';
import { SOURCE_MATERIAL } from '../constants';
import Button from './Button';

interface StudyViewProps {
  onBack: () => void;
}

const StudyView: React.FC<StudyViewProps> = ({ onBack }) => {
  // Enhanced parser to clean text and provide better structure
  const renderContent = (text: string) => {
    return text.split('\n').map((line, index) => {
      // Clean bold syntax (**text**) from the line for display
      const cleanLine = line.replace(/\*\*/g, '').replace(/#/g, '').trim();
      
      // Parse Bold text for rendering within elements (simple regex replacement)
      const parseBold = (str: string) => {
        const parts = str.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="text-yellow-400 font-bold">{part.slice(2, -2)}</strong>;
          }
          return part;
        });
      };

      // Header 1 (# )
      if (line.startsWith('# ')) {
        return (
            <h1 key={index} className="text-2xl md:text-3xl font-extrabold mt-10 mb-6 border-b-4 border-yellow-400 pb-2 text-yellow-400 uppercase tracking-tight">
                {line.replace('# ', '')}
            </h1>
        );
      }
      
      // Header 2 (## )
      if (line.startsWith('## ')) {
        return (
            <div key={index} className="mt-8 mb-4">
                <h2 className="text-lg md:text-xl font-bold text-white bg-blue-800 px-4 py-2 border-l-4 border-blue-400 inline-block rounded-r-md shadow-md uppercase tracking-wide">
                    {line.replace('## ', '')}
                </h2>
            </div>
        );
      }
      
      // Header 3 (### )
      if (line.startsWith('### ')) {
        return (
            <h3 key={index} className="text-base md:text-lg font-bold mt-6 mb-2 text-blue-200 uppercase flex items-center">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                {line.replace('### ', '')}
            </h3>
        );
      }
      
      // List Items (* )
      if (line.startsWith('* ')) {
        return (
            <div key={index} className="ml-2 md:ml-4 mb-3 flex items-start group">
                <span className="text-blue-400 mr-3 mt-1 text-xs">➤</span>
                <p className="text-sm md:text-base text-blue-50 group-hover:text-white transition-colors leading-relaxed">
                    {parseBold(line.replace('* ', ''))}
                </p>
            </div>
        );
      }
      
      // Horizontal Rule (---)
      if (line.trim() === '---') {
        return <div key={index} className="my-10 border-t border-blue-800/50"></div>;
      }
      
      // Ordered Lists (1. )
      if (/^\d+\./.test(line)) {
          return (
             <div key={index} className="ml-2 md:ml-4 mb-4 flex items-start">
                <span className="text-yellow-400 font-bold mr-3 min-w-[1.5rem]">{line.split('.')[0]}.</span>
                <p className="text-sm md:text-base text-gray-100 font-medium">
                    {parseBold(line.replace(/^\d+\.\s*/, ''))}
                </p>
             </div>
          );
      }

      // Empty lines
      if (line.trim().length === 0) {
        return <div key={index} className="h-2"></div>;
      }

      // Default Paragraph
      return (
        <p key={index} className="mb-2 text-sm md:text-base leading-relaxed text-blue-100/80">
            {parseBold(line)}
        </p>
      );
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col h-full bg-[#002b52]"> {/* Slightly darker blue for contrast */}
      <div className="flex justify-between items-center mb-0 sticky top-0 bg-[#003B70] p-4 border-b border-blue-600 z-20 shadow-xl">
        <div className="flex items-center gap-3">
             <div className="bg-yellow-400 text-blue-900 p-1 rounded font-bold text-xs">NOTA</div>
             <h2 className="text-lg font-bold uppercase tracking-wider text-white hidden md:block">Arkib Rujukan PDRM</h2>
        </div>
        <Button onClick={onBack} variant="secondary" className="py-2 px-4 text-xs bg-blue-800 border-blue-500 hover:bg-blue-700">KEMBALI KE MENU</Button>
      </div>
      
      <div className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-blue-900 bg-gradient-to-b from-[#003B70] to-[#002040]">
        <div className="max-w-4xl mx-auto p-6 md:p-12 font-sans">
            <div className="bg-blue-900/30 p-8 rounded-xl border border-blue-700/50 shadow-2xl backdrop-blur-sm">
                {renderContent(SOURCE_MATERIAL)}
            </div>
            
            <div className="text-center mt-12 text-blue-500 text-xs uppercase tracking-widest opacity-50">
                Dokumen Tamat • Sulit & Persendirian
            </div>
        </div>
      </div>
    </div>
  );
};

export default StudyView;