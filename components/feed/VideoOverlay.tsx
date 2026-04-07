import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Video } from '../../types';

interface VideoOverlayProps {
  video: Video;
  onUsernamePress: () => void;
}

export function VideoOverlay({ video, onUsernamePress }: VideoOverlayProps) {
  const [expanded, setExpanded] = useState(false);

  const captionTruncated =
    !expanded && video.caption.length > 80
      ? video.caption.slice(0, 80) + '...'
      : video.caption;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onUsernamePress} activeOpacity={0.7}>
        <View style={styles.usernameRow}>
          <Text style={styles.username}>@{video.user.username}</Text>
          {video.user.isVerified && (
            <Ionicons
              name="checkmark-circle"
              size={14}
              color={Colors.accent}
              style={styles.verifiedIcon}
            />
          )}
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.8}
      >
        <Text style={styles.caption}>
          {captionTruncated}
          {!expanded && video.caption.length > 80 && (
            <Text style={styles.more}> more</Text>
          )}
        </Text>
      </TouchableOpacity>

      <View style={styles.soundRow}>
        <Ionicons name="musical-note" size={12} color={Colors.white} />
        <Text style={styles.soundName} numberOfLines={1}>
          {video.soundName}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: '75%',
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.xs,
  },
  username: {
    color: Colors.white,
    fontSize: Layout.fontSize.md,
    fontWeight: '700',
  },
  verifiedIcon: {
    marginLeft: 4,
  },
  caption: {
    color: Colors.white,
    fontSize: Layout.fontSize.sm,
    lineHeight: 18,
    marginBottom: Layout.spacing.sm,
  },
  more: {
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  soundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  soundName: {
    color: Colors.white,
    fontSize: Layout.fontSize.xs,
    flex: 1,
  },
});
