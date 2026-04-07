import React, { useCallback, useRef } from 'react';
import {
  FlatList,
  Dimensions,
  ViewToken,
  StyleSheet,
} from 'react-native';
import { Video } from '../../types';
import { VideoCard } from './VideoCard';
import { Colors } from '../../constants/colors';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface VideoFeedProps {
  videos: Video[];
  onLike: (videoId: string) => void;
  onBookmark: (videoId: string) => void;
  onComment: (videoId: string) => void;
  onReact: (videoId: string) => void;
  onShare: (videoId: string) => void;
  onProfilePress: (userId: string) => void;
  onDoubleTapLike: (videoId: string) => void;
}

export function VideoFeed({
  videos,
  onLike,
  onBookmark,
  onComment,
  onReact,
  onShare,
  onProfilePress,
  onDoubleTapLike,
}: VideoFeedProps) {
  const activeIndexRef = useRef(0);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        activeIndexRef.current = viewableItems[0].index;
      }
    },
    []
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderItem = useCallback(
    ({ item, index }: { item: Video; index: number }) => (
      <VideoCard
        video={item}
        isActive={index === activeIndexRef.current}
        onLike={() => onLike(item.id)}
        onComment={() => onComment(item.id)}
        onReact={() => onReact(item.id)}
        onShare={() => onShare(item.id)}
        onBookmark={() => onBookmark(item.id)}
        onProfilePress={() => onProfilePress(item.user.id)}
        onDoubleTap={() => onDoubleTapLike(item.id)}
      />
    ),
    [onLike, onComment, onReact, onShare, onBookmark, onProfilePress, onDoubleTapLike]
  );

  const keyExtractor = useCallback((item: Video) => item.id, []);

  return (
    <FlatList
      data={videos}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      snapToInterval={SCREEN_HEIGHT}
      snapToAlignment="start"
      decelerationRate="fast"
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
      getItemLayout={(_, index) => ({
        length: SCREEN_HEIGHT,
        offset: SCREEN_HEIGHT * index,
        index,
      })}
      style={styles.list}
      removeClippedSubviews
      maxToRenderPerBatch={3}
      windowSize={5}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: Colors.black,
  },
});
