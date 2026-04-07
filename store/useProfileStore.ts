import { create } from 'zustand';
import { MOCK_USERS } from '../constants/mockData';

interface ProfileState {
  followedUserIds: Set<string>;
  toggleFollow: (userId: string) => void;
  isFollowing: (userId: string) => boolean;
}

const initialFollowed = new Set(
  MOCK_USERS.filter((u) => u.isFollowing).map((u) => u.id)
);

export const useProfileStore = create<ProfileState>((set, get) => ({
  followedUserIds: initialFollowed,

  toggleFollow: (userId: string) => {
    set((state) => {
      const next = new Set(state.followedUserIds);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }
      return { followedUserIds: next };
    });
  },

  isFollowing: (userId: string) => {
    return get().followedUserIds.has(userId);
  },
}));
