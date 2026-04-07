import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Video } from '../../types';
import { formatCount } from '../../utils/formatters';

const GAP = 2;
const COLUMNS = 3;
const ITEM_SIZE = (Dimensions.get('window').width - GAP * (COLUMNS - 1)) / COLUMNS;

interface VideoGridProps {
  videos: Video[];
  onVideoPress?: (video: Video) => void;
}

export function VideoGrid({ videos, onVideoPress }: VideoGridProps) {
  if (videos.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="videocam-outline" size={48} color={Colors.textTertiary} />
        <Text style={styles.emptyText}>No videos yet</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={videos}
      numColumns={COLUMNS}
      keyExtractor={(item) => item.id}
      scrollEnabled={false}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.grid}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.item}
          onPress={() => onVideoPress?.(item)}
          activeOpacity={0.8}
        >
          <Image
            source={{ uri: item.thumbnailUrl }}
            style={styles.thumbnail}
            contentFit="cover"
            transition={200}
          />
          <View style={styles.overlay}>
            <Ionicons name="play" size={12} color={Colors.white} />
            <Text style={styles.viewCount}>{formatCount(item.likesCount)}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: GAP,
  },
  row: {
    gap: GAP,
  },
  item: {
    width: ITEM_SIZE,
    height: ITEM_SIZE * 1.4,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewCount: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.xxxl * 2,
  },
  emptyText: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.md,
    marginTop: Layout.spacing.md,
  },
});
