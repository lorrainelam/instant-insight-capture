
import React from 'react';
import { Calendar, Tag, ChevronRight, Quote } from 'lucide-react';
import { Snippet } from '../types';

interface SnippetCardProps {
  snippet: Snippet;
  onClick: (s: Snippet) => void;
}

export const SnippetCard: React.FC<SnippetCardProps> = ({ snippet, onClick }) => {
  const dateStr = new Date(snippet.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric'
  });

  return (
    <div 
      onClick={() => onClick(snippet)}
      className="group bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
          {snippet.category}
        </span>
        <div className="flex items-center gap-1 text-slate-400 text-[10px]">
          <Calendar size={12} />
          {dateStr}
        </div>
      </div>
      
      <h3 className="text-base font-bold text-slate-800 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
        {snippet.title}
      </h3>
      
      <div className="relative flex-grow">
        <Quote className="absolute -left-1 -top-1 text-indigo-50 opacity-10" size={32} />
        <p className="text-sm text-slate-600 line-clamp-3 mb-4 relative z-10 italic">
          "{snippet.content.length > 150 ? snippet.content.substring(0, 150) + '...' : snippet.content}"
        </p>
      </div>

      <div className="flex flex-wrap gap-1 mt-auto">
        {snippet.tags.slice(0, 3).map(tag => (
          <span key={tag} className="text-[10px] text-slate-400 font-medium">
            #{tag}
          </span>
        ))}
        {snippet.tags.length > 3 && (
          <span className="text-[10px] text-slate-300">+{snippet.tags.length - 3}</span>
        )}
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs font-bold uppercase">View Details</span>
        <ChevronRight size={16} />
      </div>
    </div>
  );
};
