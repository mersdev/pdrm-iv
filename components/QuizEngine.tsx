
import React, { useState, useEffect, useRef } from 'react';
import { Question, QuizResult } from '../types';
import Button from './Button';

interface QuizEngineProps {
  questions: Question[];
  onFinish: (result: QuizResult) => void;
  onExit: () => void;
}

const QUESTION_DURATION = 20; // seconds

const QuizEngine: React.FC<QuizEngineProps> = ({ questions, onFinish, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewState, setViewState] = useState<'QUESTION' | 'FEEDBACK'>('QUESTION');
  
  // Game State
  const [score, setScore] = useState(0); // Total points
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<Question[]>([]);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Question[]>([]);
  
  // Turn State
  const [timeLeft, setTimeLeft] = useState(QUESTION_DURATION);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [pointsEarned, setPointsEarned] = useState(0);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentQuestion = questions[currentIndex];
  const isFlagged = flaggedQuestions.some(q => q.id === currentQuestion.id);

  useEffect(() => {
    if (viewState === 'QUESTION') {
      setTimeLeft(QUESTION_DURATION);
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, viewState]);

  const handleTimeUp = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    submitAnswer(-1); // -1 indicates timeout/no answer
  };

  const handleOptionClick = (index: number) => {
    if (viewState !== 'QUESTION') return;
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedOption(index);
    submitAnswer(index);
  };

  const handleFlagToggle = () => {
    setFlaggedQuestions(prev => {
      if (prev.some(q => q.id === currentQuestion.id)) {
        return prev.filter(q => q.id !== currentQuestion.id);
      } else {
        return [...prev, currentQuestion];
      }
    });
  };

  const submitAnswer = (index: number) => {
    const isCorrect = index === currentQuestion.correctOptionIndex;
    let earned = 0;

    if (isCorrect) {
      const speedFactor = timeLeft / QUESTION_DURATION;
      earned = Math.round(500 + (500 * speedFactor));
      
      const currentStreak = streak + 1;
      setStreak(currentStreak);
      if (currentStreak > maxStreak) setMaxStreak(currentStreak);
      
      const streakBonus = Math.min((currentStreak - 1) * 100, 500);
      earned += streakBonus;

      setScore((prev) => prev + earned);
      setCorrectCount((prev) => prev + 1);
    } else {
      setStreak(0);
      setWrongAnswers(prev => [...prev, currentQuestion]);
    }

    setPointsEarned(earned);
    setViewState('FEEDBACK');
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setViewState('QUESTION');
    } else {
      finishQuiz();
    }
  };
  
  const finishQuiz = () => {
     onFinish({
        score: correctCount, 
        totalQuestions: questions.length,
        totalPoints: score,
        maxStreak: maxStreak,
        wrongAnswers: wrongAnswers,
        flaggedQuestions: flaggedQuestions
      });
  };

  const progress = ((currentIndex) / questions.length) * 100;

  if (viewState === 'FEEDBACK') {
    const isCorrect = selectedOption === currentQuestion.correctOptionIndex;
    return (
        <div className={`flex flex-col items-center justify-center h-full min-h-[60vh] animate-in zoom-in duration-300 ${isCorrect ? 'bg-blue-900 border-yellow-400' : 'bg-red-900/90 border-red-500'} text-white p-8 rounded-lg border-4 shadow-2xl relative overflow-hidden`}>
            
            {/* Visual Indicator */}
            <div className="mb-6 scale-150">
                {isCorrect ? (
                    <div className="w-20 h-20 rounded-full border-4 border-yellow-400 bg-yellow-400 text-blue-900 flex items-center justify-center animate-[bounce_1s_infinite] shadow-lg">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                ) : (
                     <div className="w-20 h-20 rounded-full border-4 border-white bg-transparent flex items-center justify-center opacity-90">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                )}
            </div>

            <h2 className="text-4xl md:text-6xl font-bold uppercase mb-4 tracking-tighter text-center shadow-black drop-shadow-md">
                {isCorrect ? "BETUL" : "SALAH"}
            </h2>
            
            <div className={`text-2xl font-mono mb-6 ${isCorrect ? 'text-yellow-400' : 'text-red-200'}`}>
                {isCorrect ? `+${pointsEarned} MATA` : "0 MATA"}
            </div>

            {/* Explanation Section */}
            <div className="text-center mb-8 max-w-md w-full">
                {!isCorrect && (
                    <div className="mb-4 border-l-4 border-white p-4 bg-black/20 text-left">
                        <p className="text-xs uppercase tracking-widest opacity-80 mb-2 font-bold text-yellow-400">Fakta Sebenar</p>
                        <p className="text-sm md:text-base leading-snug">
                            {currentQuestion.explanation}
                        </p>
                    </div>
                )}

                <div className="bg-black/20 p-4 rounded border border-white/10">
                    <p className="text-xs uppercase tracking-widest opacity-60 mb-2">Jawapan yang betul ialah</p>
                    <p className="text-xl font-bold text-white">
                        {currentQuestion.options[currentQuestion.correctOptionIndex]}
                    </p>
                </div>
            </div>

            <div className="flex gap-8 mb-8 text-sm font-mono border-t border-b border-white/20 py-4 w-full justify-center">
                <div className="flex flex-col items-center">
                    <span className="opacity-60 text-xs uppercase">Jumlah Markah</span>
                    <span className="font-bold text-xl text-yellow-400">{score}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="opacity-60 text-xs uppercase">Berturut</span>
                    <span className="font-bold text-xl text-yellow-400">x{streak}</span>
                </div>
            </div>

            <Button 
                onClick={currentIndex === questions.length - 1 ? finishQuiz : handleNext}
                variant={isCorrect ? 'primary' : 'secondary'}
                className="animate-pulse shadow-lg"
            >
                {currentIndex === questions.length - 1 ? 'TAMAT TEMUDUGA' : 'SOALAN SETERUSNYA'}
            </Button>
        </div>
    )
  }

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col h-full min-h-[70vh] justify-between relative">
      
      {/* Top Bar: Progress & Exit */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-4">
                <span className="bg-yellow-400 text-blue-900 text-xs font-bold px-2 py-1 rounded-sm shadow-sm">S {currentIndex + 1}/{questions.length}</span>
                <span className="text-xs font-mono tracking-widest text-yellow-400">MATA: {score}</span>
            </div>
            <button onClick={onExit} className="text-xs text-blue-300 hover:text-white uppercase hover:underline font-bold">BATAL</button>
        </div>
        <div className="w-full h-2 bg-blue-900 border border-blue-700 rounded-full overflow-hidden">
            <div 
                className="h-full bg-yellow-400 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(250,204,21,0.5)]" 
                style={{ width: `${progress}%` }}
            />
        </div>
      </div>

      {/* Timer Bar */}
      <div className="w-full bg-blue-900 h-1 mb-8 overflow-hidden">
        <div 
            className={`h-full transition-all duration-1000 linear ${timeLeft < 5 ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-white'}`}
            style={{ width: `${(timeLeft / QUESTION_DURATION) * 100}%` }}
        />
      </div>

      {/* Question Content */}
      <div className="flex-grow flex flex-col justify-center">
        <div className="relative mb-8">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight text-white drop-shadow-md">
                {currentQuestion.questionText}
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, idx) => (
            <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                className="group relative h-24 md:h-32 bg-blue-900/40 border-2 border-blue-500 hover:bg-blue-800 hover:border-yellow-400 hover:shadow-[0_0_15px_rgba(250,204,21,0.3)] transition-all duration-200 flex items-center px-6 rounded-lg overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-1 opacity-20 group-hover:opacity-100 transition-opacity">
                   <div className="w-4 h-4 rounded-full border border-current"></div>
                </div>
                
                {/* Shapes */}
                <div className="absolute top-3 left-3 text-blue-400 text-[10px] font-mono group-hover:text-yellow-400">
                    {idx === 0 && 'A'}
                    {idx === 1 && 'B'}
                    {idx === 2 && 'C'}
                    {idx === 3 && 'D'}
                </div>
                
                <span className="text-left text-sm md:text-lg font-bold text-blue-50 group-hover:text-white group-hover:scale-105 transition-transform origin-left pl-4">
                    {option}
                </span>
            </button>
          ))}
        </div>

        <div className="flex justify-center mt-6">
             <button 
                onClick={handleFlagToggle}
                className={`px-4 py-2 rounded border transition-all duration-200 text-[10px] md:text-xs font-bold uppercase tracking-widest ${isFlagged ? 'bg-red-600 border-red-400 text-white shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'bg-transparent border-blue-500/30 text-blue-400 hover:text-white hover:border-blue-400 hover:bg-blue-900/30'}`}
                title="Tanda soalan ini sebagai tidak berkaitan"
            >
                {isFlagged ? '🚩 DILAPOR' : '🏳️ TIDAK BERKAITAN'}
            </button>
        </div>
      </div>
      
      <div className="text-center mt-8 text-xs text-blue-300 font-mono">
        MASA BAKI: <span className={`${timeLeft < 5 ? 'text-red-500 font-bold' : 'text-white'}`}>{timeLeft}s</span>
      </div>
    </div>
  );
};

export default QuizEngine;
