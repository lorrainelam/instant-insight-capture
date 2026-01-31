
import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Check, X, ClipboardPaste } from 'lucide-react';
import { analyzeSnippet } from '../services/geminiService';
import { Snippet, AIParsedSnippet } from '../types';

interface CaptureWidgetProps {
  onSave: (snippet: Snippet) => void;
}

export const CaptureWidget: React.FC<CaptureWidgetProps> = ({ onSave }) => {
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<AIParsedSnippet | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setContent(text);
        processContent(text);
      }
    } catch (err) {
      console.error("Failed to read clipboard:", err);
    }
  };

  const processContent = async (text: string) => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    const result = await analyzeSnippet(text);
    setPrediction(result);
    setIsAnalyzing(false);
  };

  const confirmSave = () => {
    if (!prediction) return;
    const newSnippet: Snippet = {
      id: crypto.randomUUID(),
      content,
      createdAt: Date.now(),
      ...prediction
    };
    onSave(newSnippet);
    reset();
  };

  const reset = () => {
    setContent('');
    setPrediction(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8 sticky top-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden ring-4 ring-indigo-500/10">
        <div className="p-1">
          <div className="relative">
            <textarea
              ref={inputRef}
              className="w-full p-4 pr-12 text-slate-700 placeholder-slate-400 bg-transparent border-none focus:ring-0 resize-none min-h-[100px]"
              placeholder="Paste inspired thoughts, snippets, or URLs here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.metaKey) processContent(content);
              }}
            />
            <button 
              onClick={handlePaste}
              className="absolute right-4 top-4 p-2 text-slate-400 hover:text-indigo-600 transition-colors"
              title="Paste from clipboard"
            >
              <ClipboardPaste size={20} />
            </button>
          </div>
        </div>

        {isAnalyzing && (
          <div className="px-4 py-3 bg-indigo-50 flex items-center gap-3 animate-pulse">
            <Loader2 size={18} className="animate-spin text-indigo-600" />
            <span className="text-sm font-medium text-indigo-700">AI is categorizing your insight...</span>
          </div>
        )}

        {prediction && !isAnalyzing && (
          <div className="px-4 py-4 bg-indigo-50 border-t border-indigo-100 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-bold text-indigo-900 leading-tight mb-1">{prediction.title}</h4>
                <p className="text-xs text-indigo-700/80 italic line-clamp-1">{prediction.summary}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={reset}
                  className="p-1.5 rounded-full hover:bg-red-100 text-red-500 transition-colors"
                >
                  <X size={18} />
                </button>
                <button 
                  onClick={confirmSave}
                  className="p-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all transform hover:scale-110 active:scale-95 flex items-center gap-1 px-3"
                >
                  <Check size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">Confirm</span>
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="bg-indigo-200 text-indigo-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                {prediction.category}
              </span>
              {prediction.tags.map(tag => (
                <span key={tag} className="bg-white/60 text-indigo-600 text-[10px] px-2 py-0.5 rounded-full border border-indigo-200">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {!prediction && !isAnalyzing && content.trim() && (
          <div className="px-4 py-2 flex justify-end">
            <button 
              onClick={() => processContent(content)}
              className="flex items-center gap-2 px-4 py-1.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              <Send size={16} />
              Process
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
