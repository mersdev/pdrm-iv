
import React, { useState, useCallback } from 'react';
import { generateQuizQuestions } from './services/geminiService';
import QuizEngine from './components/QuizEngine';
import StudyView from './components/StudyView';
import Loading from './components/Loading';
import Button from './components/Button';
import { Question, QuizState, QuizResult, QuestionCount } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<QuizState>(QuizState.MENU);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Revision State
  const [showRevision, setShowRevision] = useState(false);
  
  // Configuration
  const [questionCount, setQuestionCount] = useState<QuestionCount>(5);

  const startQuiz = useCallback(async () => {
    setGameState(QuizState.LOADING);
    setErrorMsg('');
    setShowRevision(false);
    try {
      const qs = await generateQuizQuestions(questionCount);
      setQuestions(qs);
      setGameState(QuizState.PLAYING);
    } catch (e) {
      console.error(e);
      setErrorMsg("Gagal mendapatkan data misi. Sambungan tidak stabil dikesan.");
      setGameState(QuizState.ERROR);
    }
  }, [questionCount]);

  const handleFinish = (res: QuizResult) => {
    setResult(res);
    setGameState(QuizState.FINISHED);
  };

  const resetGame = () => {
    setGameState(QuizState.MENU);
    setQuestions([]);
    setResult(null);
    setShowRevision(false);
  };

  const handleExportIrrelevant = () => {
    if (!result || !result.flaggedQuestions || result.flaggedQuestions.length === 0) return;

    const exportData = JSON.stringify(result.flaggedQuestions, null, 2);
    const blob = new Blob([exportData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `irrelevant_questions_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert(`Berjaya mengeksport ${result.flaggedQuestions.length} soalan.`);
  };

  const handleShareWhatsapp = () => {
    if (!result || !result.flaggedQuestions || result.flaggedQuestions.length === 0) return;

    const phoneNumber = '60165709826';
    let message = `*LAPORAN SOALAN TIDAK BERKAITAN (PDRM-IV)*\n\nTerdapat ${result.flaggedQuestions.length} soalan yang dilaporkan:\n`;
    
    result.flaggedQuestions.forEach((q, index) => {
        // Truncate text slightly to keep URL manageable
        const qText = q.questionText.length > 80 ? q.questionText.substring(0, 80) + '...' : q.questionText;
        message += `\n${index + 1}. [ID: ${q.id}] ${qText}`;
    });

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const renderContent = () => {
    switch (gameState) {
      case QuizState.MENU:
        return (
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-2xl mx-auto">
            <div className="space-y-4">
              <div className="flex justify-center mb-6">
                 {/* Abstract Logo Representation */}
                 <div className="w-24 h-24 border-4 border-yellow-400 rounded-full flex items-center justify-center bg-blue-900 relative shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                    <span className="text-4xl">👮</span>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-600 rounded-full"></div>
                 </div>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none text-white drop-shadow-lg">
                PDRM<br/><span className="text-yellow-400">IV</span>
              </h2>
              <p className="text-blue-200 max-w-md mx-auto text-sm md:text-base leading-relaxed border-t border-b border-blue-400/30 py-4 my-8 font-semibold">
                MODUL PERSEDIAAN TEMUDUGA<br/>
                <span className="text-xs font-normal opacity-80">Perlembagaan • Mahkamah • Kepimpinan • Integriti</span>
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-4 max-w-xs mx-auto">
              <Button onClick={() => setGameState(QuizState.CONFIG)} className="text-lg py-4 shadow-lg">
                MULA SESI
              </Button>
              <Button onClick={() => setGameState(QuizState.STUDY)} variant="secondary">
                NOTA RUJUKAN
              </Button>
            </div>

            <div className="pt-12 text-xs text-blue-300/60 uppercase tracking-widest">
              Persediaan Calon Polis Diraja Malaysia
            </div>
          </div>
        );

      case QuizState.CONFIG:
        return (
          <div className="max-w-xl mx-auto w-full space-y-8 animate-in zoom-in duration-300">
             <div className="border-l-4 border-yellow-400 pl-6">
                <h2 className="text-3xl font-bold mb-2 text-white">KONFIGURASI SESI</h2>
                <p className="text-blue-200">Pilih tahap intensiti.</p>
             </div>

             <div className="grid grid-cols-3 gap-4">
               {[5, 10, 20].map((count) => (
                 <button
                    key={count}
                    onClick={() => setQuestionCount(count as QuestionCount)}
                    className={`h-32 border-2 flex flex-col items-center justify-center transition-all duration-200 shadow-lg ${
                        questionCount === count 
                        ? 'bg-yellow-400 text-blue-900 border-yellow-400 scale-105' 
                        : 'bg-blue-900/50 text-white border-blue-400/50 hover:border-yellow-400 hover:bg-blue-800'
                    }`}
                 >
                    <span className="text-4xl font-bold">{count}</span>
                    <span className="text-xs uppercase tracking-widest mt-2 font-bold">SOALAN</span>
                 </button>
               ))}
             </div>

             <div className="pt-8 flex gap-4">
                <Button onClick={() => setGameState(QuizState.MENU)} variant="secondary" fullWidth>
                    KEMBALI
                </Button>
                <Button onClick={startQuiz} fullWidth>
                    MULA UJIAN
                </Button>
             </div>
          </div>
        );

      case QuizState.STUDY:
        return <StudyView onBack={() => setGameState(QuizState.MENU)} />;

      case QuizState.LOADING:
        return (
          <div className="h-[50vh] flex flex-col items-center justify-center gap-6">
              <Loading />
          </div>
        );

      case QuizState.PLAYING:
        return (
          <QuizEngine 
            questions={questions} 
            onFinish={handleFinish}
            onExit={resetGame}
          />
        );

      case QuizState.FINISHED:
        return (
            <div className="text-center space-y-8 animate-in zoom-in duration-300 w-full max-w-2xl mx-auto relative">
               
               {/* Revision Modal Overlay */}
               {showRevision && result?.wrongAnswers && result.wrongAnswers.length > 0 && (
                   <div className="absolute inset-0 z-50 bg-[#003B70]/90 backdrop-blur-md flex flex-col items-center justify-center p-4">
                       <div className="w-full max-w-3xl h-full flex flex-col bg-blue-950 border-2 border-yellow-500 shadow-2xl rounded-lg overflow-hidden">
                           <div className="p-4 border-b border-blue-800 flex justify-between items-center bg-blue-900">
                               <h3 className="text-lg font-bold uppercase tracking-widest text-yellow-400">Laporan Prestasi</h3>
                               <button onClick={() => setShowRevision(false)} className="text-blue-300 hover:text-white">✕</button>
                           </div>
                           <div className="flex-grow overflow-y-auto p-6 space-y-6 text-left">
                               <div className="bg-red-900/40 border-l-4 border-red-500 p-4 mb-4 text-sm text-red-100">
                                   Ruang Penambahbaikan: {result.wrongAnswers.length}
                               </div>
                               {result.wrongAnswers.map((q, idx) => (
                                   <div key={idx} className="border-b border-blue-800/50 pb-4 last:border-0">
                                       <p className="text-xs text-blue-400 uppercase mb-1">Soalan</p>
                                       <p className="font-bold text-white mb-2">{q.questionText}</p>
                                       <div className="bg-blue-900/50 p-3 rounded border border-blue-700">
                                            <p className="text-xs text-yellow-500/80 uppercase mb-1">Jawapan & Fakta</p>
                                            <p className="text-sm text-blue-100">{q.explanation}</p>
                                       </div>
                                   </div>
                               ))}
                           </div>
                           <div className="p-4 border-t border-blue-800 bg-blue-900 text-right">
                               <Button onClick={() => setShowRevision(false)} variant="secondary" className="text-xs py-2">TUTUP LAPORAN</Button>
                           </div>
                       </div>
                   </div>
               )}

               <div className="border-2 border-yellow-500 p-8 md:p-12 bg-blue-900/80 relative overflow-hidden shadow-2xl rounded-lg">
                  <div className="absolute top-0 left-0 w-full h-2 bg-yellow-500"></div>
                  
                  <p className="text-blue-300 uppercase tracking-widest mb-4 text-sm font-bold">Keputusan Temuduga</p>
                  
                  <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mb-8">
                      <div className="text-center">
                          <div className="text-6xl md:text-7xl font-bold text-white">{result?.score}</div>
                          <div className="text-xs uppercase text-blue-300 mt-1">Betul</div>
                      </div>
                      <div className="h-12 w-px bg-blue-500 hidden md:block"></div>
                      <div className="text-center">
                          <div className="text-6xl md:text-7xl font-bold text-yellow-400">{result?.totalPoints}</div>
                          <div className="text-xs uppercase text-blue-300 mt-1">Markah</div>
                      </div>
                  </div>

                  <div className="bg-blue-950 rounded p-4 mb-8 border border-blue-800">
                     <div className="flex justify-between text-sm font-mono mb-2 text-blue-200">
                        <span>KOMPETENSI</span>
                        <span>{result ? Math.round((result.score / result.totalQuestions) * 100) : 0}%</span>
                     </div>
                     <div className="h-3 w-full bg-blue-900 rounded-full overflow-hidden border border-blue-700">
                        <div 
                            className={`h-full ${result && (result.score / result.totalQuestions) > 0.7 ? 'bg-green-500' : 'bg-yellow-500'}`}
                            style={{width: `${result ? (result.score / result.totalQuestions) * 100 : 0}%`}}
                        />
                     </div>
                  </div>

                  <p className="text-lg md:text-xl font-bold text-white">
                    {result && result.score === result.totalQuestions ? "CEMERLANG - SANGAT DISYORKAN" : 
                     result && result.score > result.totalQuestions / 2 ? "LULUS - SESUAI UNTUK PERKHIDMATAN" : "GAGAL - PERLU ULANGKAJI"}
                  </p>
                  
                  {/* Export Irrelevant Button */}
                  {result?.flaggedQuestions && result.flaggedQuestions.length > 0 && (
                      <div className="mt-8 pt-6 border-t border-blue-800 flex flex-col items-center gap-2">
                        <p className="text-xs text-blue-300 mb-2">Anda telah menanda {result.flaggedQuestions.length} soalan sebagai tidak berkaitan.</p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button 
                                onClick={handleExportIrrelevant}
                                className="text-xs font-bold text-red-300 hover:text-red-100 uppercase tracking-wider underline decoration-red-500/50 hover:decoration-red-400"
                            >
                                Muat Turun JSON
                            </button>
                            <span className="text-blue-600 hidden sm:inline">|</span>
                            <button 
                                onClick={handleShareWhatsapp}
                                className="text-xs font-bold text-green-400 hover:text-green-200 uppercase tracking-wider underline decoration-green-500/50 hover:decoration-green-400 flex items-center gap-1"
                            >
                                <span className="text-lg">📱</span> Lapor Admin (WhatsApp)
                            </button>
                        </div>
                      </div>
                  )}
               </div>

               <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <Button onClick={() => setGameState(QuizState.CONFIG)}>TEMUDUGA BARU</Button>
                 {result?.wrongAnswers && result.wrongAnswers.length > 0 && (
                     <Button onClick={() => setShowRevision(true)} variant="secondary" className="border-red-500 text-red-100 hover:bg-red-600 hover:border-red-600">SEMAK KESILAPAN</Button>
                 )}
                 <Button onClick={resetGame} variant="secondary">MENU UTAMA</Button>
               </div>
            </div>
        );

      case QuizState.ERROR:
        return (
            <div className="text-center space-y-4 border border-red-500/50 bg-red-900/20 p-8 max-w-md mx-auto rounded-lg">
              <h3 className="text-red-400 font-bold text-xl tracking-widest">RALAT SAMBUNGAN</h3>
              <p className="text-blue-200 text-sm font-mono">{errorMsg}</p>
              <Button onClick={resetGame} variant="secondary">CUBA LAGI</Button>
            </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#003B70] text-white flex flex-col font-mono selection:bg-yellow-400 selection:text-blue-900">
      {/* Header */}
      {gameState !== QuizState.PLAYING && (
        <header className="p-6 border-b border-blue-800 flex justify-between items-center sticky top-0 bg-[#003B70]/95 backdrop-blur-sm z-30 shadow-md">
            <h1 className="text-lg font-bold tracking-tighter uppercase border-2 border-yellow-400 px-2 cursor-pointer flex items-center gap-2" onClick={() => setGameState(QuizState.MENU)}>
                PDRM<span className="bg-yellow-400 text-blue-900 px-1 font-extrabold">IV</span>
            </h1>
            <div className="text-[10px] md:text-xs text-blue-300 font-bold tracking-wider">
                CALON: MOD TEMUDUGA
            </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-10" 
             style={{backgroundImage: 'linear-gradient(#4FA4FF 1px, transparent 1px), linear-gradient(90deg, #4FA4FF 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
        </div>
        
        {/* Decorative PDRM Stripes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/5 -rotate-45 transform translate-x-32 -translate-y-32 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600/5 -rotate-45 transform -translate-x-32 translate-y-32 pointer-events-none"></div>

        <div className="z-10 w-full h-full flex flex-col justify-center">
            {renderContent()}
        </div>
      </main>

      {/* Footer */}
      {gameState === QuizState.MENU && (
        <footer className="p-6 text-center text-[10px] text-blue-400 uppercase tracking-widest border-t border-blue-800">
            PDRM Interview Prep // Gemini-3-Flash
        </footer>
      )}
    </div>
  );
};

export default App;
