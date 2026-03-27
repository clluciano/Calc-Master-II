/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Lightbulb, 
  CheckCircle2, 
  ChevronRight, 
  RefreshCw,
  GraduationCap,
  BrainCircuit,
  HelpCircle,
  ExternalLink,
  Camera,
  Upload,
  X,
  Loader2,
  Sparkles
} from 'lucide-react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';
import { GoogleGenAI } from "@google/genai";
import { problems, Problem } from './problems';
import { cn } from './lib/utils';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Helper component to render text with embedded LaTeX ($...$)
const MathText = ({ text, className }: { text: string, className?: string }) => {
  const parts = text.split(/(\$[^\$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith('$') && part.endsWith('$')) {
          return <InlineMath key={i} math={part.slice(1, -1)} />;
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
};

export default function App() {
  const [currentProblem, setCurrentProblem] = useState<Problem | null>(null);
  const [showConcept, setShowConcept] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  
  // AI Scanner State
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Math News State
  const [mathNews, setMathNews] = useState<{ title: string; content: string; url?: string }[] | null>(null);
  const [isLoadingNews, setIsLoadingNews] = useState(false);

  useEffect(() => {
    getRandomProblem();
    fetchMathNews();
  }, []);

  const fetchMathNews = async () => {
    setIsLoadingNews(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: "Provide 3 short, interesting news items about recent breakthroughs or events in mathematics from the last few months. Format as a JSON array of objects with 'title', 'content', and 'url' (if available).",
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                title: { type: "STRING" },
                content: { type: "STRING" },
                url: { type: "STRING" }
              },
              required: ["title", "content"]
            }
          }
        }
      });

      const newsData = JSON.parse(response.text || "[]");
      setMathNews(newsData);
    } catch (error) {
      console.error("Error fetching math news:", error);
      // Fallback static news if API fails
      setMathNews([
        {
          title: "Progress on the Riemann Hypothesis",
          content: "Recent computational efforts have verified the hypothesis for trillions of zeros, providing further evidence for one of math's greatest unsolved mysteries."
        },
        {
          title: "New 'Einstein' Tile Discovered",
          content: "Mathematicians recently found a single shape that can tile a surface without ever repeating a pattern, solving a 50-year-old problem in geometry."
        }
      ]);
    } finally {
      setIsLoadingNews(false);
    }
  };

  const getRandomProblem = () => {
    const availableProblems = problems.filter(p => !history.includes(p.id));
    
    let nextProblem: Problem;
    if (availableProblems.length === 0) {
      setHistory([]);
      nextProblem = problems[Math.floor(Math.random() * problems.length)];
    } else {
      nextProblem = availableProblems[Math.floor(Math.random() * availableProblems.length)];
    }

    setCurrentProblem(nextProblem);
    setHistory(prev => [...prev, nextProblem.id]);
    setShowConcept(false);
    setShowSolution(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAiAdvice(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeProblem = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const base64Data = selectedImage.split(',')[1];
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: [
          {
            role: "user",
            parts: [
              { text: "You are a Calculus II expert. Analyze this math problem and provide clear, step-by-step advice on how to solve it. Focus on the core concept and the first few steps. Use LaTeX notation for math (surround with $). Keep the advice encouraging and academic." },
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: base64Data
                }
              }
            ]
          }
        ]
      });

      setAiAdvice(response.text || "I couldn't analyze the problem. Please try a clearer photo.");
    } catch (error) {
      console.error("AI Analysis error:", error);
      setAiAdvice("An error occurred while analyzing the image. Please check your connection and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!currentProblem) return null;

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-[#E6E6E6]">
      {/* Header */}
      <header className="border-b border-[#1A1A1A]/10 py-6 px-8 flex justify-between items-center sticky top-0 bg-[#FDFCFB]/80 backdrop-blur-md z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white">
            <GraduationCap size={20} />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-widest">Calc II Master</h1>
            <p className="text-[10px] text-[#1A1A1A]/50 font-medium uppercase tracking-wider">Stewart 9th Edition Study Guide</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsScannerOpen(true)}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white px-4 py-2 border border-[#1A1A1A] transition-all"
          >
            <Camera size={14} />
            <span>AI Scanner</span>
          </button>
          <a 
            href="https://www.cengage.com/c/calculus-early-transcendentals-9e-stewart/9781337613927/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors"
          >
            <span>Textbook</span>
            <ExternalLink size={12} />
          </a>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40">
            Problem {history.length} / {problems.length}
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProblem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-12"
          >
            {/* Problem Section */}
            <section className="space-y-8">
              <div className="flex items-center gap-2 text-[#1A1A1A]/40">
                <BookOpen size={14} />
                <span className="text-[11px] font-bold uppercase tracking-widest">
                  Chapter {currentProblem.chapter} • Section {currentProblem.section}
                </span>
              </div>
              
              <div className="relative">
                <div className="absolute -left-12 top-0 text-4xl font-serif italic text-[#1A1A1A]/10 select-none">Q.</div>
                <div className="text-3xl md:text-4xl font-serif leading-tight tracking-tight">
                  <MathText text={currentProblem.question} />
                </div>
              </div>
            </section>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
              <button
                onClick={() => setShowConcept(!showConcept)}
                className={cn(
                  "group relative flex items-center justify-between p-6 border transition-all duration-300",
                  showConcept 
                    ? "bg-[#1A1A1A] border-[#1A1A1A] text-white" 
                    : "bg-white border-[#1A1A1A]/10 hover:border-[#1A1A1A]"
                )}
              >
                <div className="flex items-center gap-4">
                  <BrainCircuit size={20} className={cn("transition-transform group-hover:scale-110", showConcept ? "text-white" : "text-[#1A1A1A]")} />
                  <span className="text-xs font-bold uppercase tracking-widest">Concept</span>
                </div>
                <HelpCircle size={16} className="opacity-30" />
              </button>

              <button
                onClick={() => setShowSolution(!showSolution)}
                className={cn(
                  "group relative flex items-center justify-between p-6 border transition-all duration-300",
                  showSolution 
                    ? "bg-[#1A1A1A] border-[#1A1A1A] text-white" 
                    : "bg-white border-[#1A1A1A]/10 hover:border-[#1A1A1A]"
                )}
              >
                <div className="flex items-center gap-4">
                  <CheckCircle2 size={20} className={cn("transition-transform group-hover:scale-110", showSolution ? "text-white" : "text-[#1A1A1A]")} />
                  <span className="text-xs font-bold uppercase tracking-widest">Solution</span>
                </div>
                <Lightbulb size={16} className="opacity-30" />
              </button>

              <button
                onClick={getRandomProblem}
                className="group relative flex items-center justify-between p-6 bg-white border border-[#1A1A1A]/10 hover:border-[#1A1A1A] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <RefreshCw size={20} className="text-[#1A1A1A] transition-transform group-hover:rotate-180 duration-500" />
                  <span className="text-xs font-bold uppercase tracking-widest">Skip</span>
                </div>
                <ChevronRight size={16} className="opacity-30" />
              </button>
            </div>

            {/* Info Panels */}
            <div className="space-y-4">
              <AnimatePresence>
                {showConcept && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 bg-[#F5F5F3] border-l-4 border-[#1A1A1A]">
                      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/50 mb-4">Core Concept</h3>
                      <div className="text-lg font-serif italic text-[#1A1A1A]">
                        <MathText text={currentProblem.concept} />
                      </div>
                    </div>
                  </motion.div>
                )}

                {showSolution && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 bg-[#1A1A1A] text-white">
                      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-4">Step-by-Step Solution</h3>
                      <div className="text-lg leading-relaxed font-serif">
                        <MathText text={currentProblem.solution} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Math News Section */}
            <section className="pt-24 pb-12 border-t border-[#1A1A1A]/5">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#1A1A1A]/5 rounded-full flex items-center justify-center text-[#1A1A1A]">
                    <Sparkles size={16} />
                  </div>
                  <h2 className="text-xs font-bold uppercase tracking-widest">Mathematics Dispatch</h2>
                </div>
                <button 
                  onClick={fetchMathNews}
                  disabled={isLoadingNews}
                  className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors flex items-center gap-2"
                >
                  {isLoadingNews ? <Loader2 size={12} className="animate-spin" /> : <RefreshCw size={12} />}
                  <span>Refresh News</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {isLoadingNews && !mathNews ? (
                  Array.from({ length: 2 }).map((_, i) => (
                    <div key={i} className="space-y-4 animate-pulse">
                      <div className="h-6 bg-[#1A1A1A]/5 w-3/4" />
                      <div className="h-20 bg-[#1A1A1A]/5 w-full" />
                    </div>
                  ))
                ) : (
                  mathNews?.map((item, i) => (
                    <motion.article 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="group space-y-4"
                    >
                      <h3 className="text-xl font-serif leading-tight group-hover:underline decoration-[#1A1A1A]/20 underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#1A1A1A]/60 leading-relaxed">
                        {item.content}
                      </p>
                      {item.url && (
                        <a 
                          href={item.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors"
                        >
                          Read More <ExternalLink size={10} />
                        </a>
                      )}
                    </motion.article>
                  ))
                )}
              </div>
            </section>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* AI Scanner Modal */}
      <AnimatePresence>
        {isScannerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsScannerOpen(false)}
              className="absolute inset-0 bg-[#1A1A1A]/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-[#1A1A1A]/10 flex justify-between items-center bg-[#FDFCFB]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white">
                    <Sparkles size={16} />
                  </div>
                  <h2 className="text-xs font-bold uppercase tracking-widest">AI Problem Scanner</h2>
                </div>
                <button 
                  onClick={() => setIsScannerOpen(false)}
                  className="p-2 hover:bg-[#1A1A1A]/5 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {!selectedImage ? (
                  <div className="border-2 border-dashed border-[#1A1A1A]/10 rounded-xl p-12 flex flex-col items-center justify-center text-center space-y-4 hover:border-[#1A1A1A]/30 transition-colors">
                    <div className="w-16 h-16 bg-[#1A1A1A]/5 rounded-full flex items-center justify-center text-[#1A1A1A]/40">
                      <Upload size={32} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest mb-1">Upload Screenshot</h3>
                      <p className="text-xs text-[#1A1A1A]/50">Drop your problem image here or click to browse</p>
                    </div>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="relative group">
                      <img 
                        src={selectedImage} 
                        alt="Selected problem" 
                        className="w-full rounded-lg border border-[#1A1A1A]/10"
                      />
                      <button 
                        onClick={() => {
                          setSelectedImage(null);
                          setAiAdvice(null);
                        }}
                        className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur shadow-lg rounded-full hover:bg-white transition-all"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {!aiAdvice && !isAnalyzing && (
                      <button 
                        onClick={analyzeProblem}
                        className="w-full py-4 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#333] transition-all flex items-center justify-center gap-3"
                      >
                        <Sparkles size={16} />
                        <span>Analyze Problem</span>
                      </button>
                    )}

                    {isAnalyzing && (
                      <div className="w-full py-12 flex flex-col items-center justify-center space-y-4 text-[#1A1A1A]/50">
                        <Loader2 size={32} className="animate-spin" />
                        <p className="text-[10px] font-bold uppercase tracking-widest">AI is thinking...</p>
                      </div>
                    )}

                    {aiAdvice && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 bg-[#F5F5F3] border-l-4 border-[#1A1A1A] space-y-4"
                      >
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/50">AI Advice</h3>
                        <div className="text-lg font-serif leading-relaxed text-[#1A1A1A]">
                          <MathText text={aiAdvice} />
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-8 flex justify-between items-end pointer-events-none">
        <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A1A1A]/20 vertical-rl transform rotate-180">
          Calculus II Study Assistant
        </div>
        <div className="pointer-events-auto">
          <div className="flex gap-2">
            {problems.map((p) => (
              <div 
                key={p.id}
                className={cn(
                  "w-1 h-1 rounded-full transition-all duration-300",
                  history.includes(p.id) ? "bg-[#1A1A1A] scale-125" : "bg-[#1A1A1A]/10"
                )}
              />
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
