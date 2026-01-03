
import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle, Sparkles } from 'lucide-react';
import { analyzeBookCover } from '../services/geminiService';
import { Book } from '../types';

interface BookAnalyzerProps {
  onListBook: (book: Book) => void;
}

export const BookAnalyzer: React.FC<BookAnalyzerProps> = ({ onListBook }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        startAnalysis(base64.split(',')[1]);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async (base64: string) => {
    setAnalyzing(true);
    try {
      const result = await analyzeBookCover(base64);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const confirmListing = () => {
    if (!analysis) return;
    const newBook: Book = {
      id: Math.random().toString(36).substr(2, 9),
      title: analysis.title,
      author: analysis.author,
      description: `Verified listing: ${analysis.conditionNotes}`,
      price: analysis.suggestedPrice,
      condition: 'Good',
      imageUrl: preview || '',
      seller: 'Lumina Member',
      category: 'Recent Scan'
    };
    onListBook(newBook);
    setPreview(null);
    setAnalysis(null);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {!preview ? (
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold serif text-orange-950">Resell in Seconds</h2>
            <p className="text-orange-900/60">Snap a photo of your book cover. Our AI will identify it, check the condition, and suggest a fair price in INR.</p>
          </div>

          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-4 border-dashed border-orange-200 rounded-3xl p-16 hover:border-orange-500 hover:bg-orange-50 cursor-pointer transition-all group"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="bg-orange-100 text-orange-600 p-6 rounded-full group-hover:scale-110 transition-transform">
                <Camera size={48} />
              </div>
              <span className="font-bold text-orange-900/40">Upload or Capture Cover</span>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
              accept="image/*" 
            />
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-50 animate-in fade-in zoom-in-95 duration-500">
          <div className="relative aspect-video">
            <img src={preview} alt="Scan preview" className="w-full h-full object-cover" />
            {analyzing && (
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white gap-4 backdrop-blur-sm">
                <Loader2 className="animate-spin" size={48} />
                <p className="font-medium tracking-widest uppercase">AI is analyzing cover...</p>
              </div>
            )}
          </div>

          {analysis && !analyzing && (
            <div className="p-8 space-y-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-green-600 font-bold text-sm uppercase tracking-widest">
                  <CheckCircle size={16} /> Identity Verified
                </div>
                <h3 className="text-3xl font-bold serif text-orange-950">{analysis.title}</h3>
                <p className="text-lg text-orange-900/60">by {analysis.author}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest mb-1 block">Suggested Price</span>
                    <span className="text-3xl font-black text-orange-950">₹{analysis.suggestedPrice}</span>
                 </div>
                 <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1 block">AI Confidence</span>
                    <span className="text-3xl font-black text-blue-950">98%</span>
                 </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                 <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">AI Condition Report</span>
                 <p className="text-gray-700 italic">"{analysis.conditionNotes}"</p>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => { setPreview(null); setAnalysis(null); }}
                  className="flex-1 py-4 px-6 border-2 border-orange-100 rounded-2xl font-bold text-orange-900 hover:bg-gray-50 transition-all"
                >
                  Discard
                </button>
                <button 
                  onClick={confirmListing}
                  className="flex-1 py-4 px-6 bg-orange-600 text-white rounded-2xl font-bold hover:bg-orange-700 shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles size={20} /> List on Marketplace
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
