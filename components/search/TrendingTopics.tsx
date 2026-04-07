import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { MOCK_TOPICS } from '../../constants/mockData';
import { formatCount } from '../../utils/formatters';

interface TrendingTopicsProps {
  onTopicPress?: (topicId: string) => void;
}

export function TrendingTopics({ onTopicPress }: TrendingTopicsProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Trending Topics</Text>
      <FlatList
        data={MOCK_TOPICS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.topicCard, { borderLeftColor: item.color }]}
            onPress={() => onTopicPress?.(item.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.topicIcon}>{item.icon}</Text>
            <View style={styles.topicInfo}>
              <Text style={styles.topicName}>{item.name}</Text>
              <Text style={styles.topicCount}>
                {formatCount(item.videoCount)} videos
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: Layout.spacing.xl,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
  },
  grid: {
    paddingHorizontal: Layout.spacing.lg,
  },
  row: {
    gap: Layout.spacing.md,
    marginBottom: Layout.spacing.md,
  },
  topicCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceLight,
    borderRadius: Layout.radius.md,
    padding: Layout.spacing.md,
    borderLeftWidth: 3,
    gap: Layout.spacing.md,
  },
  topicIcon: {
    fontSize: 24,
  },
  topicInfo: {
    flex: 1,
  },
  topicName: {
    color: Colors.text,
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
  topicCount: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    marginTop: 2,
  },
});
