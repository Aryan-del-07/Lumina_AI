
import React, { useEffect, useState } from 'react';
import { BookOpen, Sparkles, ShieldCheck, Mail, AlertCircle, ArrowRight, User } from 'lucide-react';
import { UserProfile } from '../types';

// Declare google on window to fix TypeScript errors for external library
declare global {
  interface Window {
    google: any;
  }
}

interface LoginViewProps {
  onLogin: (user: UserProfile) => void;
}

const PLACEHOLDER_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [isClientConfigured, setIsClientConfigured] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    const clientId = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com"; 
    const isPlaceholder = clientId === PLACEHOLDER_ID;
    setIsClientConfigured(!isPlaceholder);

    const initializeGoogle = () => {
      if (window.google && !isPlaceholder) {
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: handleCredentialResponse,
          });
          window.google.accounts.id.renderButton(
            document.getElementById("googleBtn"),
            { theme: "outline", size: "large", width: "100%" }
          );
        } catch (err) {
          console.error("Google SDK Init Error:", err);
        }
      }
    };

    const handleCredentialResponse = (response: any) => {
      // In a real production app, you would verify this JWT
      console.log("Encoded JWT ID token received");
      simulateLogin();
    };

    const timer = setTimeout(initializeGoogle, 1000);
    return () => clearTimeout(timer);
  }, []);

  const simulateLogin = () => {
    const finalName = name.trim() || 'New Reader';
    const handle = finalName.toLowerCase().replace(/\s+/g, '_') + Math.floor(Math.random() * 100);
    
    onLogin({
      id: 'u-' + Date.now(),
      name: finalName,
      handle: handle,
      bio: 'Just started my literary journey on Lumina. Excited to discover new books!',
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${finalName}`,
      followers: 0,
      following: 0,
      readBooks: [],
      readingGoal: 12,
      genreStats: [],
      wishlist: []
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-orange-950">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-600/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-400/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-md w-full relative z-10">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-white/10 text-center">
          <div className="flex justify-center mb-8">
            <div className="bg-orange-600 p-4 rounded-3xl text-white shadow-2xl shadow-orange-600/30">
              <BookOpen size={40} />
            </div>
          </div>
          
          <h1 className="text-4xl font-black serif text-orange-950 mb-2 tracking-tight">Lumina</h1>
          <p className="text-orange-900/60 font-medium mb-10">Your personal AI-powered library.</p>
          
          <div className="space-y-6">
            <div className="text-left space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-900/40 ml-2">What's your name?</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-300" size={18} />
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name to personalize profile..."
                  className="w-full bg-orange-50 border-2 border-orange-100 rounded-2xl py-4 pl-12 pr-4 text-orange-950 font-bold focus:outline-none focus:border-orange-500 transition-all"
                />
              </div>
            </div>

            <div className="relative flex items-center gap-4 py-2">
              <div className="flex-1 h-px bg-orange-100"></div>
              <span className="text-[9px] font-black uppercase tracking-widest text-orange-900/20 whitespace-nowrap">Authentication Methods</span>
              <div className="flex-1 h-px bg-orange-100"></div>
            </div>

            {isClientConfigured && (
              <div id="googleBtn" className="w-full min-h-[44px]"></div>
            )}
            
            <button 
              onClick={simulateLogin}
              className="w-full flex items-center justify-center gap-3 py-5 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95 group"
            >
              <Mail size={18} /> 
              <span>Start My Journey</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mt-10 pt-8 border-t border-orange-50 space-y-4">
             <div className="flex items-center gap-3 justify-center text-orange-900/30">
               <ShieldCheck size={16} />
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">Private & Secure</span>
             </div>
             <p className="text-[9px] text-orange-900/30 font-medium leading-relaxed">
               By entering, you create a personalized literary space. We never share your data with third parties.
             </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 text-orange-100/40">
           <div className="flex flex-col items-center gap-1">
             <Sparkles size={20} />
             <span className="text-[8px] font-black uppercase">AI Sage</span>
           </div>
           <div className="w-px h-8 bg-white/10"></div>
           <div className="flex flex-col items-center gap-1">
             <BookOpen size={20} />
             <span className="text-[8px] font-black uppercase">Your Library</span>
           </div>
        </div>
      </div>
    </div>
  );
};
