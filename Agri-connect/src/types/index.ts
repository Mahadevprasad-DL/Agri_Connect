export interface Farmer {
  id: string;
  name: string;
  location: string;
  story: string;
  image: string;
  crops: string[];
  rating: number;
  experience: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'fruits' | 'vegetables' | 'flowers' | 'grains';
  price: number;
  unit: string;
  image: string;
  farmerId: string;
  farmerName: string;
  seasonal: boolean;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SubscriptionBox {
  id: string;
  name: string;
  description: string;
  price: number;
  items: string[];
  image: string;
  popular?: boolean;
}

export interface CropVote {
  id: string;
  name: string;
  category: string;
  image: string;
  votes: number;
  userVoted: 'like' | 'dislike' | null;
}

export interface FarmStory {
  id: string;
  title: string;
  description: string;
  image: string;
  farmerName: string;
  date: string;
}

export type Language = 'en' | 'hi' | 'kn';