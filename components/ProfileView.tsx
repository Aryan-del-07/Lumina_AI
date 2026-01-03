
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Settings, Edit3, Award, BookOpen, BarChart3, ChevronRight, Save, X, Info, Trophy, Target, Sparkles, RefreshCw } from 'lucide-react';

interface ProfileViewProps {
  user: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

const RANKS = [
  { name: 'Novice Narrator', lv: '1-10', color: 'bg-gray-400' },
  { name: 'Page Turner', lv: '11-20', color: 'bg-green-500' },
  { name: 'Bookworm', lv: '21-30', color: 'bg-blue-500' },
  { name: 'Literary Scholar', lv: '31-40', color: 'bg-indigo-500' },
  { name: 'Literary Sage', lv: '41-50', color: 'bg-orange-500' },
  { name: 'Archivist', lv: '51-60', color: 'bg-purple-600' },
  { name: 'Grand Librarian', lv: '61+', color: 'bg-yellow-500' },
];

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showRankLegend, setShowRankLegend] = useState(false);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(user.readingGoal.toString());
  const [editForm, setEditForm] = useState({
    name: user.name,
    handle: user.handle,
    bio: user.bio,
    avatarSeed: user.name
  });

  const handleSave = () => {
    onUpdateProfile({
      name: editForm.name,
      handle: editForm.handle,
      bio: editForm.bio,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${editForm.avatarSeed}`
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({
      name: user.name,
      handle: user.handle,
      bio: user.bio,
      avatarSeed: user.name
    });
    setIsEditing(false);
  };

  const handleGoalSave = () => {
    const newGoal = parseInt(goalInput) || user.readingGoal;
    onUpdateProfile({ readingGoal: newGoal });
    setIsEditingGoal(false);
  };

  const progressPercentage = Math.min(100, (user.readBooks.length / user.readingGoal) * 100);

  return (
    <div className="max-w-2xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 px-4">
      <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-orange-50 mb-6 relative">
        {!isEditing ? (
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative group">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-orange-100 shadow-lg group-hover:scale-105 transition-transform duration-500">
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              </div>
              <button onClick={() => setIsEditing(true)} className="absolute bottom-1 right-1 bg-orange-600 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
                <Edit3 size={16} />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left space-y-2">
              <div className="flex items-center justify-center md:justify-between">
                <h2 className="text-3xl font-black serif text-orange-950">{user.name}</h2>
                <button onClick={() => setIsEditing(true)} className="hidden md:block p-2 text-orange-900/40 hover:text-orange-600 transition-colors">
                  <Settings size={20} />
                </button>
              </div>
              <p className="text-orange-600 font-bold">@{user.handle}</p>
              <p className="text-orange-950/60 text-sm leading-relaxed max-w-md mx-auto md:mx-0 italic">"{user.bio}"</p>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black serif text-orange-950">Identity Studio</h3>
                <p className="text-[10px] uppercase font-black tracking-widest text-orange-900/40">Customize your literary persona</p>
              </div>
              <div className="flex gap-2">
                <button onClick={handleCancel} className="p-3 text-gray-400 hover:text-red-500 transition-colors bg-gray-50 rounded-2xl">
                  <X size={20} />
                </button>
                <button onClick={handleSave} className="bg-orange-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 text-sm font-bold shadow-lg shadow-orange-600/20 active:scale-95 transition-all">
                  <Save size={18} /> Save Identity
                </button>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex flex-col items-center gap-4">
                 <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-orange-100 shadow-xl bg-orange-50 relative group">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${editForm.avatarSeed}`} 
                      alt="Preview" 
                      className="w-full h-full object-cover" 
                    />
                 </div>
                 <button 
                  onClick={() => setEditForm(prev => ({ ...prev, avatarSeed: Math.random().toString(36).substring(7) }))}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-orange-600 hover:text-orange-700 transition-colors"
                 >
                   <RefreshCw size={12} /> New Avatar
                 </button>
              </div>

              <div className="flex-1 grid gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-orange-900/40 ml-2">Display Name</label>
                  <input 
                    type="text" 
                    value={editForm.name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value, avatarSeed: prev.avatarSeed === prev.name ? e.target.value : prev.avatarSeed }))}
                    className="w-full bg-orange-50 border-2 border-orange-100 rounded-2xl p-4 text-orange-950 focus:outline-none focus:border-orange-600/40 font-bold transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-orange-900/40 ml-2">Public Handle</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400 font-bold">@</span>
                    <input 
                      type="text" 
                      value={editForm.handle}
                      onChange={(e) => setEditForm(prev => ({ ...prev, handle: e.target.value.toLowerCase().replace(/\s+/g, '') }))}
                      className="w-full bg-orange-50 border-2 border-orange-100 rounded-2xl p-4 pl-10 text-orange-950 focus:outline-none focus:border-orange-600/40 font-bold transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-orange-900/40 ml-2">Personal Literary Bio</label>
              <textarea 
                rows={3}
                value={editForm.bio}
                onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Share your favorite genres, currently reading list, or library goals..."
                className="w-full bg-orange-50 border-2 border-orange-100 rounded-2xl p-4 text-orange-950 focus:outline-none focus:border-orange-600/40 font-medium text-sm resize-none transition-all"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-orange-50">
          <div className="text-center">
            <p className="text-2xl font-black text-orange-950">{user.followers}</p>
            <p className="text-[10px] uppercase font-black text-orange-900/30 tracking-widest">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-orange-950">{user.following}</p>
            <p className="text-[10px] uppercase font-black text-orange-900/30 tracking-widest">Following</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-orange-950">{user.readBooks.length}</p>
            <p className="text-[10px] uppercase font-black text-orange-900/30 tracking-widest">Books Read</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-orange-50 mb-6 animate-in slide-in-from-right duration-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2.5 rounded-xl text-green-600">
              <Target size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black serif text-orange-950 tracking-tight">Annual Reading Goal</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-orange-900/40">Personal Milestone</p>
            </div>
          </div>
          {!isEditingGoal ? (
            <button onClick={() => setIsEditingGoal(true)} className="p-2 text-orange-950 hover:text-orange-600 transition-all active:scale-95">
              <Edit3 size={18} />
            </button>
          ) : (
            <div className="flex items-center gap-2 animate-in zoom-in-95">
              <input 
                type="number"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                className="w-16 bg-orange-50 border-2 border-orange-100 rounded-xl p-2 text-center font-bold text-orange-950"
              />
              <button onClick={handleGoalSave} className="bg-green-600 text-white p-2 rounded-xl shadow-lg shadow-green-600/20 active:scale-95">
                <Save size={16} />
              </button>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="flex justify-between items-end">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-orange-950 tracking-tighter">{user.readBooks.length}</span>
              <span className="text-xl font-black text-orange-900/20 italic">/ {user.readingGoal}</span>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-green-600 font-black text-xs uppercase tracking-tighter mb-1">
                <Sparkles size={14} />
                {progressPercentage >= 100 ? "Goal achieved!" : `${Math.max(0, user.readingGoal - user.readBooks.length)} more to go`}
              </div>
              <p className="text-[10px] font-black text-orange-900/40 uppercase tracking-widest">Books Completed</p>
            </div>
          </div>

          <div className="h-6 w-full bg-orange-50 rounded-2xl overflow-hidden border-2 border-orange-100 p-1">
            <div 
              className={`h-full rounded-xl transition-all duration-1000 ease-out shadow-sm ${progressPercentage >= 100 ? 'bg-green-500' : 'bg-orange-600'}`}
              style={{ width: `${progressPercentage}%` }}
            >
              {progressPercentage > 15 && (
                <div className="flex items-center justify-center h-full text-[10px] font-black text-white px-2">
                  {Math.round(progressPercentage)}%
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-4">
          <h3 className="text-lg font-black serif text-orange-950 flex items-center gap-2">
            <BarChart3 size={20} className="text-orange-600" />
            Genre Intelligence
          </h3>
        </div>

        <div className="grid gap-3">
          {user.genreStats.length > 0 ? user.genreStats.map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-orange-100 flex items-center justify-between group hover:border-orange-600 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="bg-orange-50 p-3 rounded-xl text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <BookOpen size={18} />
                </div>
                <div>
                  <p className="font-bold text-orange-950">{stat.genre}</p>
                  <p className="text-xs text-orange-900/40">{stat.count} books completed</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-orange-200 group-hover:text-orange-600" />
            </div>
          )) : (
            <div className="bg-white p-12 rounded-[2.5rem] border-2 border-dashed border-orange-100 text-center">
              <p className="text-[10px] font-black text-orange-900/20 uppercase tracking-[0.3em]">Start reading to build insights</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 bg-orange-950 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
        <div className="absolute -right-8 -top-8 bg-orange-600/20 w-32 h-32 rounded-full blur-3xl group-hover:bg-orange-600/40 transition-all"></div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Award size={24} className="text-orange-400" />
            <h3 className="text-xl font-black serif">Bibliophile Rank</h3>
          </div>
          <button 
            onClick={() => setShowRankLegend(!showRankLegend)}
            className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all"
          >
            <Info size={18} />
          </button>
        </div>

        {showRankLegend ? (
          <div className="space-y-3 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-400">Progression Path</span>
              <button onClick={() => setShowRankLegend(false)} className="text-[10px] font-black uppercase text-white/50 hover:text-white">Close</button>
            </div>
            {RANKS.map((r, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-xl border border-white/5 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${r.color}`}></div>
                  <span className="text-xs font-bold text-white">{r.name}</span>
                </div>
                <span className="text-[10px] font-black text-white/40">LV {r.lv}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-3xl font-black tracking-tight uppercase italic text-orange-400">
                  {user.readBooks.length >= 41 ? "Literary Sage" : 
                   user.readBooks.length >= 31 ? "Scholar" : 
                   user.readBooks.length >= 21 ? "Bookworm" :
                   user.readBooks.length >= 11 ? "Page Turner" : "Novice"}
                </p>
                <p className="text-xs font-bold text-white/50">Keep reading to rank up</p>
              </div>
              <div className="text-right">
                <Trophy size={20} className="text-orange-400 ml-auto mb-1" />
                <p className="text-xs font-bold text-orange-400">Level {Math.max(1, user.readBooks.length)}</p>
              </div>
            </div>
            <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-orange-500 transition-all duration-1000 shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                style={{ width: `${Math.min(100, (user.readBooks.length % 10) * 10)}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-white/50 font-black uppercase tracking-widest">Progression to next badge</p>
          </div>
        )}
      </div>
    </div>
  );
};
