import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  BrainCircuit, 
  Network, 
  Code2, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Globe, 
  Layers, 
  Settings, 
  Lightbulb,
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowLeft,
  RefreshCw,
  Trophy
} from 'lucide-react';
import { SYLLABUS } from './constants';
import { Subject, MCQ, QuizState } from './types';
import { generateMCQs } from './services/gemini';

const SUBJECT_ICONS: Record<string, React.ReactNode> = {
  networks: <Network className="w-6 h-6" />,
  programming: <Code2 className="w-6 h-6" />,
  dsa: <Layers className="w-6 h-6" />,
  os: <Cpu className="w-6 h-6" />,
  se: <Settings className="w-6 h-6" />,
  web: <Globe className="w-6 h-6" />,
  ai: <BrainCircuit className="w-6 h-6" />,
  cyber: <ShieldCheck className="w-6 h-6" />,
  db: <Database className="w-6 h-6" />,
  problem_solving: <Lightbulb className="w-6 h-6" />,
};

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [quizState, setQuizState] = useState<QuizState>('idle');
  const [mcqs, setMcqs] = useState<MCQ[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const startQuiz = async (subject: Subject) => {
    setQuizState('loading');
    setIsSidebarOpen(false);
    try {
      const generated = await generateMCQs(subject, 15);
      setMcqs(generated);
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setScore(0);
      setSelectedOption(null);
      setQuizState('quiz');
    } catch (error) {
      console.error(error);
      setQuizState('idle');
      alert("Failed to generate MCQs. Please try again.");
    }
  };

  const handleAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return; // Prevent multiple clicks
    
    setSelectedOption(optionIndex);
    const newUserAnswers = [...userAnswers, optionIndex];
    setUserAnswers(newUserAnswers);

    if (optionIndex === mcqs[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < mcqs.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    } else {
      setQuizState('result');
    }
  };

  const reset = () => {
    setQuizState('idle');
    setSelectedSubject(null);
    setMcqs([]);
    setSelectedOption(null);
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Navigation Menu (Sidebar) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="w-6 h-6 text-indigo-600" />
                  <span className="font-bold text-lg">Quiz Menu</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                  <XCircle className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Select Subject</h3>
                <div className="space-y-1">
                  {SYLLABUS.map((subject) => (
                    <button
                      key={subject.id}
                      onClick={() => {
                        setSelectedSubject(subject);
                        setIsSidebarOpen(false);
                        if (quizState !== 'idle') reset();
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        selectedSubject?.id === subject.id 
                          ? 'bg-indigo-50 text-indigo-600' 
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className={selectedSubject?.id === subject.id ? 'text-indigo-600' : 'text-slate-400'}>
                        {SUBJECT_ICONS[subject.id]}
                      </div>
                      <span className="truncate">{subject.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <p className="text-xs text-slate-400 text-center">
                  IT Competency Quiz Master v1.0
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <div className="h-0.5 w-full bg-slate-600 rounded-full" />
                <div className="h-0.5 w-full bg-slate-600 rounded-full" />
                <div className="h-0.5 w-full bg-slate-600 rounded-full" />
              </div>
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <BrainCircuit className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-lg font-bold tracking-tight hidden sm:block">IT Competency Master</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {quizState !== 'idle' && (
              <button 
                onClick={reset}
                className="text-sm font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Exit Quiz
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {quizState === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Select a Subject</h2>
                <p className="text-slate-600">Choose a competency area to generate a deep-dive practice quiz.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SYLLABUS.map((subject) => (
                  <motion.div
                    key={subject.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedSubject(subject)}
                    className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                      selectedSubject?.id === subject.id 
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-lg shadow-indigo-100' 
                        : 'border-white bg-white hover:border-indigo-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl ${
                        selectedSubject?.id === subject.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {SUBJECT_ICONS[subject.id]}
                      </div>
                      <span className="text-xs font-bold px-2 py-1 bg-slate-100 rounded-full text-slate-500">
                        Weightage: {subject.weightage}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{subject.name}</h3>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                      {subject.topics.length} core topics covered in depth.
                    </p>
                    
                    {selectedSubject?.id === subject.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-4"
                      >
                        <div className="border-t border-indigo-100 pt-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">Full Syllabus ({subject.topics.length} Topics):</h4>
                          <div className="max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                            <ul className="grid grid-cols-1 gap-1">
                              {subject.topics.map((topic, i) => (
                                <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                                  <div className="w-1 h-1 bg-indigo-400 rounded-full mt-1.5 shrink-0" />
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="pt-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              startQuiz(subject);
                            }}
                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
                          >
                            Generate Practice Quiz
                            <ChevronRight className="w-4 h-4" />
                          </button>
                          <p className="text-[10px] text-center text-slate-400 mt-2">
                            AI will generate deep questions covering all topics above.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {quizState === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <BrainCircuit className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mt-6 mb-2">Generating Deep MCQs...</h2>
              <p className="text-slate-500 text-center max-w-md">
                Gemini is analyzing the syllabus for <span className="font-bold text-indigo-600">{selectedSubject?.name}</span> to create a comprehensive set of questions.
              </p>
              <div className="w-64 h-2 bg-slate-200 rounded-full mt-8 overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-600"
                  animate={{ width: ['10%', '90%'] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}

          {quizState === 'quiz' && mcqs.length > 0 && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-3xl mx-auto"
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Question {currentQuestionIndex + 1} of {mcqs.length}</span>
                  <h2 className="text-sm font-medium text-slate-500 mt-1">Topic: {mcqs[currentQuestionIndex].topic}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 transition-all duration-300" 
                      style={{ width: `${((currentQuestionIndex + 1) / mcqs.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 mb-6">
                <h3 className="text-xl font-bold text-slate-900 leading-relaxed mb-8">
                  {mcqs[currentQuestionIndex].question}
                </h3>

                <div className="space-y-3">
                  {mcqs[currentQuestionIndex].options.map((option, index) => {
                    const isSelected = selectedOption === index;
                    const isCorrect = index === mcqs[currentQuestionIndex].correctAnswer;
                    const showFeedback = selectedOption !== null;

                    let buttonClass = "w-full p-4 text-left rounded-2xl border-2 transition-all flex items-center justify-between group ";
                    
                    if (showFeedback) {
                      if (isCorrect) {
                        buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-700";
                      } else if (isSelected) {
                        buttonClass += "border-rose-500 bg-rose-50 text-rose-700";
                      } else {
                        buttonClass += "border-slate-100 bg-white text-slate-400 opacity-50";
                      }
                    } else {
                      buttonClass += "border-slate-100 bg-white hover:border-indigo-600 hover:bg-indigo-50";
                    }

                    return (
                      <button
                        key={index}
                        disabled={showFeedback}
                        onClick={() => handleAnswer(index)}
                        className={buttonClass}
                      >
                        <span className={`font-medium ${!showFeedback ? 'text-slate-700 group-hover:text-indigo-700' : ''}`}>
                          {option}
                        </span>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ml-4 ${
                          showFeedback && isCorrect ? 'border-emerald-500 bg-emerald-500' : 
                          showFeedback && isSelected && !isCorrect ? 'border-rose-500 bg-rose-500' :
                          'border-slate-200'
                        }`}>
                          {showFeedback && isCorrect && <CheckCircle2 className="w-4 h-4 text-white" />}
                          {showFeedback && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-white" />}
                          {!showFeedback && <div className="w-2 h-2 bg-indigo-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selectedOption !== null && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-8 pt-8 border-t border-slate-100"
                    >
                      <div className={`p-4 rounded-2xl mb-6 ${
                        selectedOption === mcqs[currentQuestionIndex].correctAnswer 
                          ? 'bg-emerald-50 text-emerald-800' 
                          : 'bg-rose-50 text-rose-800'
                      }`}>
                        <p className="text-sm font-bold uppercase tracking-wider mb-1">
                          {selectedOption === mcqs[currentQuestionIndex].correctAnswer ? 'Correct!' : 'Incorrect'}
                        </p>
                        <p className="text-sm leading-relaxed">
                          {mcqs[currentQuestionIndex].explanation}
                        </p>
                      </div>
                      
                      <button 
                        onClick={nextQuestion}
                        className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                      >
                        {currentQuestionIndex < mcqs.length - 1 ? 'Next Question' : 'View Results'}
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {quizState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
                <div className="inline-flex p-4 bg-indigo-100 rounded-2xl mb-6">
                  <Trophy className="w-12 h-12 text-indigo-600" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
                <p className="text-slate-500 mb-8">You've completed the assessment for {selectedSubject?.name}.</p>
                
                <div className="grid grid-cols-2 gap-4 mb-10">
                  <div className="bg-slate-50 p-6 rounded-2xl">
                    <div className="text-4xl font-black text-indigo-600 mb-1">{score}</div>
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Correct</div>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl">
                    <div className="text-4xl font-black text-slate-900 mb-1">{Math.round((score / mcqs.length) * 100)}%</div>
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Accuracy</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => startQuiz(selectedSubject!)}
                    className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Try Another Set
                  </button>
                  <button 
                    onClick={reset}
                    className="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
                  >
                    Back to All Subjects
                  </button>
                </div>
              </div>

              <div className="mt-12 text-left">
                <h3 className="text-xl font-bold mb-6">Review Answers</h3>
                <div className="space-y-6">
                  {mcqs.map((mcq, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200">
                      <div className="flex items-start gap-4">
                        {userAnswers[i] === mcq.correctAnswer ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                        ) : (
                          <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                        )}
                        <div>
                          <p className="font-bold text-slate-900 mb-4">{mcq.question}</p>
                          <div className="grid grid-cols-1 gap-2 mb-4">
                            {mcq.options.map((opt, j) => (
                              <div 
                                key={j}
                                className={`p-3 rounded-xl text-sm ${
                                  j === mcq.correctAnswer 
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold'
                                    : j === userAnswers[i]
                                      ? 'bg-rose-50 text-rose-700 border border-rose-100'
                                      : 'bg-slate-50 text-slate-500'
                                }`}
                              >
                                {opt}
                              </div>
                            ))}
                          </div>
                          <div className="bg-indigo-50 p-4 rounded-xl">
                            <p className="text-xs font-bold text-indigo-600 uppercase mb-1">Explanation</p>
                            <p className="text-sm text-indigo-900">{mcq.explanation}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            Powered by Gemini AI • Comprehensive IT Competency Syllabus (Annexure-A)
          </p>
        </div>
      </footer>
    </div>
  );
}
