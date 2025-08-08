import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Language, Product, CropVote } from '../types';

interface AppState {
  cart: CartItem[];
  language: Language;
  cropVotes: CropVote[];
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'VOTE_CROP'; payload: { cropId: string; vote: 'like' | 'dislike' } };

const initialState: AppState = {
  cart: [],
  language: 'en',
  cropVotes: []
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.product.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload, quantity: 1 }]
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.product.id !== action.payload)
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    case 'CLEAR_CART':
      return {
        ...state,
        cart: []
      };
    case 'SET_LANGUAGE':
      return {
        ...state,
        language: action.payload
      };
    case 'VOTE_CROP': {
      const { cropId, vote } = action.payload;
      return {
        ...state,
        cropVotes: state.cropVotes.map(crop => {
          if (crop.id === cropId) {
            const currentVote = crop.userVoted;
            let newVotes = crop.votes;
            
            if (currentVote === vote) {
              // Remove vote
              newVotes = crop.votes - 1;
              return { ...crop, votes: newVotes, userVoted: null };
            } else {
              // Change or add vote
              if (currentVote) {
                newVotes = crop.votes - 1; // Remove previous vote
              }
              newVotes = newVotes + 1; // Add new vote
              return { ...crop, votes: newVotes, userVoted: vote };
            }
          }
          return crop;
        })
      };
    }
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}