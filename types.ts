
export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  condition: 'New' | 'Like New' | 'Good' | 'Acceptable';
  imageUrl: string;
  seller: string;
  category: string;
}

export interface GenreStat {
  genre: string;
  count: number;
}

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  bio: string;
  avatarUrl: string;
  followers: number;
  following: number;
  readBooks: string[]; // Store IDs of books marked as read
  readingGoal: number; // Target books for the year
  genreStats: GenreStat[];
  wishlist: string[]; // Store IDs of books in wishlist
}

export interface SearchResult {
  title: string;
  author: string;
  summary: string;
  rating?: string;
  sources: Array<{ title: string; uri: string }>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  thinking?: string;
}
