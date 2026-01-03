
import React, { useState } from 'react';
import { Book } from '../types';
import { ShoppingCart, Filter, UserPlus, Heart, CheckCircle2 } from 'lucide-react';

interface MarketplaceProps {
  books: Book[];
  wishlist: string[];
  readBooks: string[];
  onToggleWishlist: (id: string) => void;
  onToggleRead: (id: string) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ books, wishlist, readBooks, onToggleWishlist, onToggleRead }) => {
  const [filter, setFilter] = useState('All');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [followedSellers, setFollowedSellers] = useState<string[]>([]);

  const categories = ['All', ...new Set(books.map(b => b.category))];
  
  const filteredBooks = books.filter(book => {
    const matchesCategory = filter === 'All' || book.category === filter;
    const matchesWishlist = !showWishlistOnly || wishlist.includes(book.id);
    return matchesCategory && matchesWishlist;
  });

  const toggleFollow = (seller: string) => {
    setFollowedSellers(prev => 
      prev.includes(seller) ? prev.filter(s => s !== seller) : [...prev, seller]
    );
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-black serif text-orange-950">Community Feed</h2>
          <p className="text-sm md:text-base text-orange-900/50">Curated listings and your private wishlist.</p>
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          <button
            onClick={() => setShowWishlistOnly(!showWishlistOnly)}
            className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border flex items-center gap-2 ${
              showWishlistOnly 
              ? 'bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/20' 
              : 'bg-white text-orange-900/40 border-orange-100 hover:bg-orange-50'
            }`}
          >
            <Heart size={12} fill={showWishlistOnly ? "white" : "none"} />
            Wishlist
          </button>
          <div className="h-6 w-px bg-orange-100 mx-2" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                filter === cat 
                ? 'bg-orange-600 text-white border-orange-600 shadow-lg shadow-orange-600/20' 
                : 'bg-white text-orange-900/40 border-orange-100 hover:bg-orange-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks.map(book => (
          <div key={book.id} className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col border border-orange-50 relative">
            <div className="relative aspect-[3/4.5] overflow-hidden bg-orange-50">
              <img src={book.imageUrl} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" loading="lazy" />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                 <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-orange-950 shadow-sm">
                   {book.condition}
                 </div>
                 {readBooks.includes(book.id) && (
                    <div className="bg-green-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg shadow-green-600/20">
                      <CheckCircle2 size={10} /> Read
                    </div>
                 )}
              </div>
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                 <button 
                  onClick={() => onToggleRead(book.id)} 
                  className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-all ${readBooks.includes(book.id) ? 'bg-green-600 text-white' : 'bg-white/80 text-orange-950 hover:bg-white'} active:scale-95`}
                  title={readBooks.includes(book.id) ? "Mark as Unread" : "Mark as Read"}
                 >
                   <CheckCircle2 size={16} />
                 </button>
                 <button onClick={() => onToggleWishlist(book.id)} className="p-2.5 rounded-full backdrop-blur-md shadow-lg transition-all bg-white/80 text-orange-950 hover:bg-white active:scale-95">
                   <Heart size={16} fill={wishlist.includes(book.id) ? "#ef4444" : "none"} color={wishlist.includes(book.id) ? "#ef4444" : "currentColor"} />
                 </button>
                 <button onClick={() => toggleFollow(book.seller)} className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-all ${followedSellers.includes(book.seller) ? 'bg-orange-600 text-white' : 'bg-white/80 text-orange-950 hover:bg-white'} active:scale-95`}>
                   <UserPlus size={16} />
                 </button>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                   <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[8px] font-black text-orange-600 border border-orange-200 uppercase tracking-tighter">
                     {book.seller[0]}
                   </div>
                   <span className="text-[10px] font-black text-orange-950 tracking-tight">{book.seller}</span>
                </div>
                <h3 className="text-xl font-black serif text-orange-950 leading-tight group-hover:text-orange-600 transition-colors line-clamp-1">{book.title}</h3>
                <p className="text-[11px] text-orange-900/60 font-medium line-clamp-2 leading-relaxed">{book.description}</p>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-orange-50">
                <div className="flex flex-col">
                  <span className="text-[9px] text-orange-900/30 font-black uppercase tracking-widest">Resale</span>
                  <span className="text-2xl font-black text-orange-950">₹{book.price}</span>
                </div>
                <button className="bg-orange-950 hover:bg-black text-white p-4 rounded-2xl transition-all shadow-xl shadow-orange-950/20 active:scale-95 group">
                  <ShoppingCart size={20} className="group-hover:rotate-12 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredBooks.length === 0 && (
        <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-orange-100">
           <p className="text-orange-900/20 font-black uppercase tracking-[0.4em] text-xs">No matching entries found.</p>
        </div>
      )}
    </div>
  );
};
