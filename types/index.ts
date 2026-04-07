export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string;
  followersCount: number;
  followingCount: number;
  likesCount: number;
  videosCount: number;
  isFollowing: boolean;
  isVerified: boolean;
}

export interface Video {
  id: string;
  user: User;
  videoUrl: string;
  thumbnailUrl: string;
  caption: string;
  soundName: string;
  likesCount: number;
  commentsCount: number;
  reactionsCount: number;
  sharesCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
  tags: string[];
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  likesCount: number;
  isLiked: boolean;
  createdAt: string;
  replies?: Comment[];
}

export type ReactionType = 'emoji' | 'gif' | 'photo';

export interface Reaction {
  id: string;
  user: User;
  type: ReactionType;
  content: string; // emoji character, gif url, or photo url
  createdAt: string;
}

export type NotificationType =
  | 'follow'
  | 'like'
  | 'comment'
  | 'reaction'
  | 'mention';

export interface Notification {
  id: string;
  type: NotificationType;
  user: User;
  text: string;
  thumbnailUrl?: string;
  createdAt: string;
  isRead: boolean;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  videoCount: number;
  color: string;
}
