
import React, { useState } from 'react';
import { BookSearch } from './components/BookSearch';
import { Marketplace } from './components/Marketplace';
import { BookAnalyzer } from './components/BookAnalyzer';
import { ChatBot } from './components/ChatBot';
import { ProfileView } from './components/ProfileView';
import { LoginView } from './components/LoginView';
import { Book, UserProfile } from './types';
import { BookOpen, ShoppingBag, Camera, MessageSquare, Search as SearchIcon, User, LogOut } from 'lucide-react';

const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    description: 'Timeless lessons on wealth, greed, and happiness.',
    price: 350,
    condition: 'Like New',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1581527249i/50648083.jpg',
    seller: 'Arjun K.',
    category: 'Finance'
  },
  {
    id: '2',
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    description: 'The exclusive biography of the Apple co-founder.',
    price: 499,
    condition: 'Good',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1511288482i/11084145.jpg',
    seller: 'Priya S.',
    category: 'Biography'
  },
  {
    id: '3',
    title: 'Atomic Habits',
    author: 'James Clear',
    description: 'An easy & proven way to build good habits and break bad ones.',
    price: 299,
    condition: 'New',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1655988385i/40121378.jpg',
    seller: 'Rahul M.',
    category: 'Self-Help'
  },
  {
    id: '4',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    description: 'A magical story about following your dreams.',
    price: 150,
    condition: 'Acceptable',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1654371463i/11235712.jpg',
    seller: 'Sneha R.',
    category: 'Fiction'
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'search' | 'marketplace' | 'analyze' | 'profile'>('search');
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    setActiveTab('search');
  };

  const handleLogout = () => {
    setUser(null);
  };

  const addBook = (newBook: Book) => {
    setBooks(prev => [newBook, ...prev]);
    setActiveTab('marketplace');
  };

  const toggleWishlist = (bookId: string) => {
    if (!user) return;
    setUser(prev => {
      if (!prev) return null;
      const isWishlisted = prev.wishlist.includes(bookId);
      return {
        ...prev,
        wishlist: isWishlisted 
          ? prev.wishlist.filter(id => id !== bookId)
          : [...prev.wishlist, bookId]
      };
    });
  };

  const toggleReadStatus = (bookId: string) => {
    if (!user) return;
    setUser(prev => {
      if (!prev) return null;
      const isRead = prev.readBooks.includes(bookId);
      return {
        ...prev,
        readBooks: isRead 
          ? prev.readBooks.filter(id => id !== bookId)
          : [...prev.readBooks, bookId]
      };
    });
  };

  const updateProfile = (updatedUser: Partial<UserProfile>) => {
    if (!user) return;
    setUser(prev => prev ? ({ ...prev, ...updatedUser }) : null);
  };

  if (!user) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaf7] overflow-x-hidden animate-in fade-in duration-1000">
      <nav className="sticky top-0 z-40 glass border-b border-orange-100 px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('search')}>
          <div className="bg-orange-600 p-1.5 md:p-2 rounded-lg text-white shadow-lg shadow-orange-600/20">
            <BookOpen size={20} className="md:w-6 md:h-6" />
          </div>
          <span className="text-xl md:text-2xl font-black serif text-orange-950 tracking-tight">Lumina</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-[10px] font-black text-orange-900/40 uppercase tracking-[0.2em]">
          <button onClick={() => setActiveTab('search')} className={`flex items-center gap-2 transition-colors ${activeTab === 'search' ? 'text-orange-600' : 'hover:text-orange-950'}`}>
            <SearchIcon size={18} /> Search
          </button>
          <button onClick={() => setActiveTab('marketplace')} className={`flex items-center gap-2 transition-colors ${activeTab === 'marketplace' ? 'text-orange-600' : 'hover:text-orange-950'}`}>
            <ShoppingBag size={18} /> Marketplace
          </button>
          <button onClick={() => setActiveTab('analyze')} className={`flex items-center gap-2 transition-colors ${activeTab === 'analyze' ? 'text-orange-600' : 'hover:text-orange-950'}`}>
            <Camera size={18} /> Sell
          </button>
          <button onClick={() => setActiveTab('profile')} className={`flex items-center gap-2 transition-colors ${activeTab === 'profile' ? 'text-orange-600' : 'hover:text-orange-950'}`}>
            <User size={18} /> My Profile
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleLogout} 
            className="p-2 text-orange-950 hover:text-red-600 transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
          <button onClick={() => setIsChatOpen(!isChatOpen)} className="bg-orange-600 text-white p-2 md:p-2.5 rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform active:scale-95">
            <MessageSquare size={20} />
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-6 md:py-8 mb-24 md:mb-0">
        {activeTab === 'search' && <BookSearch />}
        {activeTab === 'marketplace' && (
          <Marketplace 
            books={books} 
            wishlist={user.wishlist} 
            readBooks={user.readBooks}
            onToggleWishlist={toggleWishlist} 
            onToggleRead={toggleReadStatus}
          />
        )}
        {activeTab === 'analyze' && <BookAnalyzer onListBook={addBook} />}
        {activeTab === 'profile' && <ProfileView user={user} onUpdateProfile={updateProfile} />}
      </main>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-orange-100 flex items-center justify-around py-4 px-2 pb-8">
        <button onClick={() => setActiveTab('search')} className={`flex flex-col items-center gap-1 flex-1 transition-colors ${activeTab === 'search' ? 'text-orange-600' : 'text-orange-900/40'}`}>
          <SearchIcon size={22} />
          <span className="text-[10px] font-black uppercase tracking-widest">Explore</span>
        </button>
        <button onClick={() => setActiveTab('marketplace')} className={`flex flex-col items-center gap-1 flex-1 transition-colors ${activeTab === 'marketplace' ? 'text-orange-600' : 'text-orange-900/40'}`}>
          <ShoppingBag size={22} />
          <span className="text-[10px] font-black uppercase tracking-widest">Market</span>
        </button>
        <button onClick={() => setActiveTab('analyze')} className={`flex flex-col items-center gap-1 flex-1 transition-colors ${activeTab === 'analyze' ? 'text-orange-600' : 'text-orange-900/40'}`}>
          <Camera size={22} />
          <span className="text-[10px] font-black uppercase tracking-widest">Sell</span>
        </button>
        <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 flex-1 transition-colors ${activeTab === 'profile' ? 'text-orange-600' : 'text-orange-900/40'}`}>
          <User size={22} />
          <span className="text-[10px] font-black uppercase tracking-widest">Profile</span>
        </button>
      </div>

      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default App;
