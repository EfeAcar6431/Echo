import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../shared/Avatar';
import { IconButton } from '../shared/IconButton';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { formatCount } from '../../utils/formatters';
import { Video } from '../../types';

interface ActionBarProps {
  video: Video;
  onLike: () => void;
  onComment: () => void;
  onReact: () => void;
  onShare: () => void;
  onBookmark: () => void;
  onAvatarPress: () => void;
}

export function ActionBar({
  video,
  onLike,
  onComment,
  onReact,
  onShare,
  onBookmark,
  onAvatarPress,
}: ActionBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Avatar
          uri={video.user.avatarUrl}
          size="sm"
          onPress={onAvatarPress}
          showBorder
        />
      </View>

      <IconButton
        icon={video.isLiked ? 'heart' : 'heart-outline'}
        onPress={onLike}
        size={Layout.actionBar.iconSize}
        color={video.isLiked ? Colors.heart : Colors.white}
        label={formatCount(video.likesCount)}
      />

      <IconButton
        icon="chatbubble-ellipses-outline"
        onPress={onComment}
        size={Layout.actionBar.iconSize}
        color={Colors.white}
        label={formatCount(video.commentsCount)}
      />

      <IconButton
        icon="sparkles-outline"
        onPress={onReact}
        size={Layout.actionBar.iconSize}
        color={Colors.white}
        label={formatCount(video.reactionsCount)}
      />

      <IconButton
        icon="arrow-redo-outline"
        onPress={onShare}
        size={Layout.actionBar.iconSize}
        color={Colors.white}
        label={formatCount(video.sharesCount)}
      />

      <IconButton
        icon={video.isBookmarked ? 'bookmark' : 'bookmark-outline'}
        onPress={onBookmark}
        size={Layout.actionBar.iconSize}
        color={video.isBookmarked ? Colors.warning : Colors.white}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Layout.actionBar.spacing,
  },
  avatarContainer: {
    marginBottom: 4,
  },
});
