import { create } from 'zustand';
import { Reaction } from '../types';

interface FloatingReaction {
  id: string;
  content: string;
  type: 'emoji' | 'gif';
}

interface ReactionState {
  reactions: Record<string, Reaction[]>;
  floatingReactions: FloatingReaction[];
  addReaction: (videoId: string, reaction: Reaction) => void;
  addFloatingReaction: (content: string, type: 'emoji' | 'gif') => void;
  removeFloatingReaction: (id: string) => void;
}

export const useReactionStore = create<ReactionState>((set) => ({
  reactions: {},
  floatingReactions: [],

  addReaction: (videoId: string, reaction: Reaction) => {
    set((state) => ({
      reactions: {
        ...state.reactions,
        [videoId]: [...(state.reactions[videoId] || []), reaction],
      },
    }));
  },

  addFloatingReaction: (content: string, type: 'emoji' | 'gif') => {
    const id = `${Date.now()}-${Math.random()}`;
    set((state) => ({
      floatingReactions: [...state.floatingReactions, { id, content, type }],
    }));
    setTimeout(() => {
      set((state) => ({
        floatingReactions: state.floatingReactions.filter((r) => r.id !== id),
      }));
    }, 2000);
  },

  removeFloatingReaction: (id: string) => {
    set((state) => ({
      floatingReactions: state.floatingReactions.filter((r) => r.id !== id),
    }));
  },
}));
