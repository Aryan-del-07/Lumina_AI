
import React, { useState } from 'react';
import { Search, Loader2, ExternalLink, Sparkles, AlertCircle, ShieldCheck, Bookmark, Share2 } from 'lucide-react';
import { searchBookWithGrounding, getQuickSummary } from '../services/geminiService';
import { SearchResult } from '../types';

const SUGGESTIONS = ["Atomic Habits", "Money", "Steve Jobs", "Dune", "Alchemist"];

export const BookSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResult & { coverUrl?: string; mainContent?: string; ratingsContent?: string } | null>(null);
  const [hook, setHook] = useState<string | null>(null);

  const fetchRealCover = async (title: string) => {
    try {
      // langRestrict=en ensures we get original English covers
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(title)}&maxResults=3&printType=books&orderBy=relevance&langRestrict=en`);
      const data = await res.json();
      
      const item = data.items?.find((i: any) => i.volumeInfo?.imageLinks);
      if (!item) return null;
      
      const images = item.volumeInfo.imageLinks;
      // Prefer high resolution original covers
      return (images.extraLarge || images.large || images.medium || images.small || images.thumbnail)?.replace('http:', 'https:');
    } catch (e) {
      console.warn("Cover Fetch Error:", e);
      return null;
    }
  };

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const searchQuery = customQuery || query;
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setHook(null);

    try {
      // Parallel execution for maximum speed
      const [details, coverUrl, quickHook] = await Promise.all([
        searchBookWithGrounding(searchQuery),
        fetchRealCover(searchQuery),
        getQuickSummary(searchQuery)
      ]);

      const text = details.summary || "";
      let mainContent = text;
      let ratingsContent = "";

      const startTag = "[RATINGS_START]";
      const endTag = "[RATINGS_END]";

      if (text.includes(startTag)) {
        const parts = text.split(startTag);
        mainContent = parts[0].trim();
        if (parts[1]) {
          const ratingParts = parts[1].split(endTag);
          ratingsContent = ratingParts[0].trim();
          if (ratingParts[1]) mainContent += "\n\n" + ratingParts[1].trim();
        }
      }

      setResult({ 
        ...details, 
        coverUrl: coverUrl || `https://picsum.photos/seed/${encodeURIComponent(searchQuery)}/800/1200`,
        mainContent,
        ratingsContent
      });
      setHook(quickHook);
    } catch (err: any) {
      console.error(err);
      setError("Failed to fetch literary insights. Please check your connection or try a different book.");
    } finally {
      setLoading(false);
    }
  };

  const onSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    handleSearch(undefined, suggestion);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 md:space-y-12 pb-12">
      <div className="text-center space-y-3 pt-4 md:pt-12">
        <h1 className="text-4xl md:text-6xl font-black serif text-orange-950 tracking-tight">
          Lumina <span className="text-orange-600 italic">Intelligence</span>
        </h1>
        <p className="text-orange-900/50 max-w-lg mx-auto text-sm md:text-lg font-medium px-4">
          Real-time English book data and high-quality original editions.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 space-y-4">
        <form onSubmit={handleSearch} className="relative group">
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Book title..."
            className="w-full bg-white text-orange-950 border-2 border-orange-100 rounded-2xl py-4 md:py-6 px-6 md:px-8 pr-28 md:pr-36 text-base md:text-lg focus:outline-none focus:border-orange-500 transition-all shadow-xl shadow-orange-100/30"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-orange-600 text-white px-5 md:px-8 rounded-xl hover:bg-orange-700 disabled:opacity-50 transition-all flex items-center gap-2 font-black text-xs md:text-sm shadow-lg shadow-orange-600/20 active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" size={16} /> : <Search size={16} />}
            <span>Analyze</span>
          </button>
        </form>

        <div className="flex items-center flex-wrap gap-2 justify-center">
          {SUGGESTIONS.map(s => (
            <button 
              key={s}
              onClick={() => onSuggestionClick(s)}
              className="text-[10px] md:text-xs bg-orange-50 text-orange-800 font-black px-3 md:px-5 py-2 md:py-2.5 rounded-full border border-orange-100 hover:bg-orange-100 transition-all active:scale-95"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading && !result && (
        <div className="flex flex-col items-center justify-center py-16 md:py-20 space-y-6">
          <div className="relative">
             <Loader2 className="animate-spin text-orange-600 w-12 h-12 md:w-16 md:h-16" />
             <Sparkles className="absolute inset-0 m-auto text-orange-400 animate-pulse" size={24} />
          </div>
          <p className="text-orange-950 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs animate-pulse">Fetching Original English Edition...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-100 p-4 md:p-6 rounded-2xl max-w-2xl mx-auto flex items-center gap-4 text-red-800 mx-4">
          <AlertCircle className="shrink-0 text-red-500" size={24} />
          <p className="font-bold text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-5 md:p-12 shadow-2xl border border-orange-50 animate-in fade-in slide-in-from-bottom-6 duration-700 mx-4">
          <div className="flex flex-col lg:flex-row gap-8 md:gap-16">
            <div className="lg:w-1/3 space-y-6 md:space-y-8">
              <div className="aspect-[3/4.5] bg-orange-50 rounded-[1.5rem] md:rounded-[2.5rem] relative overflow-hidden shadow-2xl border-4 md:border-8 border-white max-w-xs mx-auto lg:max-w-none group">
                <img 
                  src={result.coverUrl} 
                  alt={result.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
                   <div className="bg-orange-600 text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded w-fit mb-2">Original Edition</div>
                   <h3 className="text-white font-black text-xl md:text-3xl serif leading-tight">{result.title}</h3>
                </div>
              </div>

              <div className="bg-orange-50/50 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-orange-100/50">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="text-orange-600" size={18} />
                  <span className="text-[10px] uppercase font-black tracking-widest text-orange-950">English Verified Sources</span>
                </div>
                <div className="space-y-2">
                  {result.sources.length > 0 ? result.sources.map((source, i) => (
                    <a 
                      key={i} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[10px] md:text-[11px] font-bold text-orange-900/60 hover:text-orange-600 bg-white p-3 rounded-xl transition-all border border-orange-100 shadow-sm"
                    >
                      <span className="truncate pr-2">{source.title}</span>
                      <ExternalLink size={12} className="shrink-0" />
                    </a>
                  )) : (
                    <p className="text-[10px] text-orange-900/40 italic">Searching official English databases...</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-8">
              <div>
                <h2 className="text-3xl md:text-5xl font-black serif text-orange-950 mb-3 md:mb-5 tracking-tight">Intelligence Report</h2>
                <div className="h-2 w-20 md:w-28 bg-orange-600 rounded-full"></div>
              </div>

              {hook && (
                <div className="text-xl md:text-2xl serif italic text-orange-900/70 border-l-4 border-orange-600 pl-4 md:pl-8 py-2">
                  "{hook.replace(/\*/g, '')}"
                </div>
              )}

              {result.ratingsContent && (
                <div className="bg-orange-950 text-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-2xl relative overflow-hidden group">
                  <div className="absolute -right-12 -top-12 bg-orange-600/30 w-32 h-32 md:w-48 md:h-48 rounded-full blur-3xl group-hover:bg-orange-600/50 transition-all duration-700"></div>
                  <Sparkles className="text-orange-400 mb-4 md:mb-6 w-6 h-6 md:w-8 md:h-8" />
                  <div className="whitespace-pre-wrap font-black text-sm md:text-xl leading-relaxed uppercase tracking-tighter">
                    {result.ratingsContent.replace(/\*/g, '')}
                  </div>
                </div>
              )}
              
              <div className="text-orange-950/80 leading-loose text-base md:text-xl font-medium whitespace-pre-wrap">
                {result.mainContent?.replace(/\*/g, '')}
              </div>

              <div className="pt-6 md:pt-10 flex flex-col sm:flex-row gap-4">
                <button className="flex-1 flex items-center justify-center gap-3 bg-orange-100 text-orange-950 py-5 md:py-6 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-orange-200 transition-all shadow-md active:scale-95">
                  <Bookmark size={18} /> Save To Library
                </button>
                <button className="flex-1 flex items-center justify-center gap-3 bg-orange-600 text-white py-5 md:py-6 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95">
                  <Share2 size={18} /> Share Insight
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
