import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { VideoFeed } from '../../components/feed/VideoFeed';
import { CommentsSheet } from '../../components/comments/CommentsSheet';
import { ReactionSheet } from '../../components/reactions/ReactionSheet';
import { FloatingReaction } from '../../components/reactions/FloatingReaction';
import { useFeedStore } from '../../store/useFeedStore';
import { useReactionStore } from '../../store/useReactionStore';
import { Colors } from '../../constants/colors';
import * as Haptics from 'expo-haptics';

export default function FeedScreen() {
  const router = useRouter();
  const { videos, toggleLike, toggleBookmark } = useFeedStore();
  const { floatingReactions, addFloatingReaction } = useReactionStore();

  const [commentsVideoId, setCommentsVideoId] = useState<string | null>(null);
  const [reactVideoId, setReactVideoId] = useState<string | null>(null);

  const handleDoubleTapLike = useCallback(
    (videoId: string) => {
      const video = videos.find((v) => v.id === videoId);
      if (video && !video.isLiked) {
        toggleLike(videoId);
      }
      addFloatingReaction('❤️', 'emoji');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    },
    [videos, toggleLike, addFloatingReaction]
  );

  const handleLike = useCallback(
    (videoId: string) => {
      toggleLike(videoId);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    },
    [toggleLike]
  );

  return (
    <View style={styles.container}>
      <VideoFeed
        videos={videos}
        onLike={handleLike}
        onBookmark={toggleBookmark}
        onComment={(videoId) => setCommentsVideoId(videoId)}
        onReact={(videoId) => setReactVideoId(videoId)}
        onShare={() => {}}
        onProfilePress={(userId) => router.push(`/user/${userId}`)}
        onDoubleTapLike={handleDoubleTapLike}
      />

      {floatingReactions.map((r) => (
        <FloatingReaction key={r.id} content={r.content} type={r.type} />
      ))}

      <CommentsSheet
        visible={commentsVideoId !== null}
        onClose={() => setCommentsVideoId(null)}
      />

      <ReactionSheet
        visible={reactVideoId !== null}
        onClose={() => setReactVideoId(null)}
        onReaction={(content, type) => {
          addFloatingReaction(content, type);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
});
