
import React, { useState, useEffect, useMemo } from 'react';
/* Added missing Search and Quote imports */
import { Sparkles, Brain, History, BookOpen, Trash2, Github, ExternalLink, Search, Quote } from 'lucide-react';
import { Snippet } from './types';
import { CaptureWidget } from './components/CaptureWidget';
import { SnippetCard } from './components/SnippetCard';
import { FacetedSearch } from './components/FacetedSearch';

const App: React.FC = () => {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedSnippet, setSelectedSnippet] = useState<Snippet | null>(null);

  // Initialize from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('sparkbuffer_snippets');
    if (saved) {
      setSnippets(JSON.parse(saved));
    } else {
      // Mock initial data
      const mockData: Snippet[] = [
        {
          id: '1',
          content: 'The best way to predict the future is to create it.',
          title: 'Predicting the Future',
          summary: 'A classic quote about proactivity.',
          category: 'Inspiration',
          tags: ['strategy', 'future', 'mindset'],
          createdAt: Date.now() - 1000 * 60 * 60 * 24
        },
        {
          id: '2',
          content: 'Progressive Web Apps (PWAs) are web apps that use modern web APIs along with traditional progressive enhancement strategy to create cross-platform web applications.',
          title: 'What is PWA?',
          summary: 'Technical definition of Progressive Web Apps.',
          category: 'Learning',
          tags: ['webdev', 'tech', 'pwa'],
          createdAt: Date.now() - 1000 * 60 * 60 * 5
        }
      ];
      setSnippets(mockData);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('sparkbuffer_snippets', JSON.stringify(snippets));
  }, [snippets]);

  const handleSaveSnippet = (newSnippet: Snippet) => {
    setSnippets(prev => [newSnippet, ...prev]);
  };

  const deleteSnippet = (id: string) => {
    setSnippets(prev => prev.filter(s => s.id !== id));
    if (selectedSnippet?.id === id) setSelectedSnippet(null);
  };

  const categories = useMemo(() => {
    const cats = new Set(snippets.map(s => s.category));
    return Array.from(cats).sort();
  }, [snippets]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    snippets.forEach(s => s.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [snippets]);

  const filteredSnippets = useMemo(() => {
    return snippets.filter(s => {
      const matchesSearch = !searchQuery || 
        s.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = !selectedCategory || s.category === selectedCategory;
      const matchesTag = !selectedTag || s.tags.includes(selectedTag);

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [snippets, searchQuery, selectedCategory, selectedTag]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="p-2 bg-indigo-600 rounded-lg text-white group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-200">
              <Sparkles size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              SparkBuffer
            </h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 flex items-center gap-1.5 transition-colors">
              <History size={16} /> History
            </button>
            <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 flex items-center gap-1.5 transition-colors">
              <Brain size={16} /> Insights
            </button>
          </nav>

          <div className="flex items-center gap-3">
             <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <Github size={18} />
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Capture */}
            <section>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Sparkles size={14} className="text-indigo-500" />
                Capture Instant Insight
              </h2>
              <CaptureWidget onSave={handleSaveSnippet} />
            </section>

            {/* Results Grid */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <BookOpen size={20} className="text-indigo-500" />
                  Your Knowledge Base
                  <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-500 text-xs rounded-full">
                    {filteredSnippets.length}
                  </span>
                </h2>
                <div className="flex items-center gap-2">
                  {(searchQuery || selectedCategory || selectedTag) && (
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory(null);
                        setSelectedTag(null);
                      }}
                      className="text-xs font-bold text-indigo-500 hover:underline"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </div>

              {filteredSnippets.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSnippets.map(snippet => (
                    <SnippetCard 
                      key={snippet.id} 
                      snippet={snippet} 
                      onClick={setSelectedSnippet} 
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                  <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                    <Search size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-700">No matching snippets</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">Try adjusting your filters or capture something new to start your journey.</p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar Filters */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-24">
              <FacetedSearch 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedTag={selectedTag}
                setSelectedTag={setSelectedTag}
                categories={categories}
                tags={allTags}
              />
              
              <div className="mt-8 p-6 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-2">Power User Tip</h3>
                  <p className="text-sm text-indigo-100 leading-relaxed mb-4">
                    Use ⌘ + Enter to process your content instantly. Your insights are automatically tagged using Gemini Flash for 2-second entry.
                  </p>
                  <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-bold transition-colors">
                    Learn Shortcuts
                  </button>
                </div>
                <Sparkles size={80} className="absolute -right-4 -bottom-4 opacity-10 rotate-12" />
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Snippet Modal (Detail View) */}
      {selectedSnippet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedSnippet(null)}
          />
          <div className="relative bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="p-8 overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full uppercase">
                      {selectedSnippet.category}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">
                      Captured {new Date(selectedSnippet.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 leading-tight">
                    {selectedSnippet.title}
                  </h2>
                </div>
                <button 
                  onClick={() => setSelectedSnippet(null)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-slate-400" />
                </button>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-8 relative">
                {/* Fixed missing Quote icon reference */}
                <Quote className="absolute left-4 top-4 text-indigo-500 opacity-10" size={48} />
                <p className="text-lg text-slate-700 leading-relaxed italic relative z-10">
                  {selectedSnippet.content}
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">AI Summary</h4>
                  <p className="text-slate-600 bg-white p-4 rounded-xl border border-slate-200">
                    {selectedSnippet.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Associations</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSnippet.tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg border border-slate-200">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <button 
                onClick={() => deleteSnippet(selectedSnippet.id)}
                className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-bold transition-colors"
              >
                <Trash2 size={18} />
                Delete Insight
              </button>
              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedSnippet(null)}
                  className="px-6 py-2 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors"
                >
                  Close
                </button>
                <button className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center gap-2">
                  <ExternalLink size={18} />
                  Open Source
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const X: React.FC<{size?: number; className?: string}> = ({size=24, className=""}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default App;
