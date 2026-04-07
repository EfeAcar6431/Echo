import { create } from 'zustand';
import { Video } from '../types';
import { MOCK_VIDEOS } from '../constants/mockData';

interface FeedState {
  videos: Video[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  toggleLike: (videoId: string) => void;
  toggleBookmark: (videoId: string) => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  videos: MOCK_VIDEOS,
  currentIndex: 0,

  setCurrentIndex: (index: number) => {
    set({ currentIndex: index });
  },

  toggleLike: (videoId: string) => {
    set((state) => ({
      videos: state.videos.map((v) =>
        v.id === videoId
          ? {
              ...v,
              isLiked: !v.isLiked,
              likesCount: v.isLiked ? v.likesCount - 1 : v.likesCount + 1,
            }
          : v
      ),
    }));
  },

  toggleBookmark: (videoId: string) => {
    set((state) => ({
      videos: state.videos.map((v) =>
        v.id === videoId ? { ...v, isBookmarked: !v.isBookmarked } : v
      ),
    }));
  },
}));
