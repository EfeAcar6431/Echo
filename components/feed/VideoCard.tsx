import React, { useRef, useCallback, useState } from 'react';
import { View, StyleSheet, TouchableWithoutFeedback, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Colors } from '../../constants/colors';
import { Video } from '../../types';
import { ActionBar } from './ActionBar';
import { VideoOverlay } from './VideoOverlay';
import { HeartAnimation } from './HeartAnimation';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface VideoCardProps {
  video: Video;
  isActive: boolean;
  onLike: () => void;
  onComment: () => void;
  onReact: () => void;
  onShare: () => void;
  onBookmark: () => void;
  onProfilePress: () => void;
  onDoubleTap: () => void;
}

export function VideoCard({
  video,
  isActive,
  onLike,
  onComment,
  onReact,
  onShare,
  onBookmark,
  onProfilePress,
  onDoubleTap,
}: VideoCardProps) {
  const lastTapRef = useRef(0);
  const [showHeart, setShowHeart] = useState(false);

  const handlePress = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      setShowHeart(true);
      onDoubleTap();
      setTimeout(() => setShowHeart(false), 900);
    }
    lastTapRef.current = now;
  }, [onDoubleTap]);

  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={handlePress}>
        <View style={styles.videoContainer}>
          <Image
            source={{ uri: video.thumbnailUrl }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />

          <LinearGradient
            colors={['transparent', 'transparent', 'rgba(0,0,0,0.6)']}
            style={styles.gradient}
          />

          <HeartAnimation visible={showHeart} />

          <View style={styles.overlayContainer}>
            <View style={styles.bottomRow}>
              <VideoOverlay
                video={video}
                onUsernamePress={onProfilePress}
              />
              <ActionBar
                video={video}
                onLike={onLike}
                onComment={onComment}
                onReact={onReact}
                onShare={onShare}
                onBookmark={onBookmark}
                onAvatarPress={onProfilePress}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: Colors.black,
  },
  videoContainer: {
    flex: 1,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
});
