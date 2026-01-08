import React, { useState, useEffect } from 'react';

const QUOTES = [
  "Menegakkan Keadilan...",
  "Sedia Berkhidmat...",
  "Memuatkan Perlembagaan...",
  "Menyemak Statut Perundangan...",
  "Mengakses Fail Personel...",
  "Menghubungi Bukit Aman...",
  "Meneliti Fail Kes...",
  "Prosedur Operasi Standard (SOP)...",
  "Integriti Amalan Kita...",
  "Polis Dan Masyarakat Berpisah Tiada..."
];

const Loading: React.FC = () => {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    const interval = setInterval(() => {
      setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-10 animate-in fade-in duration-500">
      
      {/* Cool Radar Animation */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Outer Ring Static */}
        <div className="absolute inset-0 border-2 border-blue-800 rounded-full opacity-50"></div>
        <div className="absolute inset-2 border border-blue-600/30 rounded-full"></div>
        
        {/* PDRM Icon Center */}
        <div className="z-10 text-4xl animate-pulse">👮</div>

        {/* Radar Sweep Effect */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
             <div className="w-full h-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(250,204,21,0.1)_200deg,rgba(250,204,21,0.8)_360deg)] animate-[spin_2s_linear_infinite] opacity-80"></div>
        </div>
        
        {/* Ping Effect */}
        <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-20 animate-ping"></div>
        
        {/* Crosshair */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="w-full h-[1px] bg-blue-400"></div>
            <div className="h-full w-[1px] bg-blue-400 absolute"></div>
        </div>
      </div>
      
      <div className="space-y-3 text-center max-w-lg px-4">
        <p className="text-xs font-mono tracking-[0.2em] uppercase text-blue-300 animate-pulse">
          SISTEM SEDANG MEMPROSES DATA
        </p>
        <p className="text-sm md:text-lg font-bold font-mono min-h-[3rem] flex items-center justify-center text-white drop-shadow-md">
          "{quote}"
        </p>
      </div>
    </div>
  );
};

export default Loading;