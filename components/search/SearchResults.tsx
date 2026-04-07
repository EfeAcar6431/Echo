import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Avatar } from '../shared/Avatar';
import { Button } from '../shared/Button';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { MOCK_VIDEOS, MOCK_USERS, MOCK_TOPICS } from '../../constants/mockData';
import { formatCount } from '../../utils/formatters';
import { useProfileStore } from '../../store/useProfileStore';

type ResultTab = 'videos' | 'users' | 'topics';

const COLUMN_GAP = 4;
const COLUMN_WIDTH = (Dimensions.get('window').width - Layout.spacing.lg * 2 - COLUMN_GAP) / 2;

export function SearchResults({ query }: { query: string }) {
  const [activeTab, setActiveTab] = useState<ResultTab>('videos');
  const { isFollowing, toggleFollow } = useProfileStore();

  const filteredVideos = MOCK_VIDEOS.filter(
    (v) =>
      v.caption.toLowerCase().includes(query.toLowerCase()) ||
      v.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredUsers = MOCK_USERS.filter(
    (u) =>
      u.username.toLowerCase().includes(query.toLowerCase()) ||
      u.displayName.toLowerCase().includes(query.toLowerCase())
  );

  const filteredTopics = MOCK_TOPICS.filter((t) =>
    t.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {(['videos', 'users', 'topics'] as ResultTab[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 'videos' && (
        <FlatList
          data={filteredVideos}
          numColumns={2}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={styles.videoRow}
          contentContainerStyle={styles.videoGrid}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.videoItem} activeOpacity={0.8}>
              <Image
                source={{ uri: item.thumbnailUrl }}
                style={styles.videoThumbnail}
                contentFit="cover"
              />
              <Text style={styles.videoCaption} numberOfLines={2}>
                {item.caption}
              </Text>
              <Text style={styles.videoMeta}>
                {formatCount(item.likesCount)} likes
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No videos found</Text>
          }
        />
      )}

      {activeTab === 'users' && (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.userList}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.userItem}>
              <Avatar uri={item.avatarUrl} size="md" />
              <View style={styles.userInfo}>
                <Text style={styles.userDisplayName}>{item.displayName}</Text>
                <Text style={styles.userUsername}>
                  @{item.username} · {formatCount(item.followersCount)} followers
                </Text>
              </View>
              <Button
                title={isFollowing(item.id) ? 'Following' : 'Follow'}
                onPress={() => toggleFollow(item.id)}
                variant={isFollowing(item.id) ? 'outline' : 'primary'}
                size="sm"
              />
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No users found</Text>
          }
        />
      )}

      {activeTab === 'topics' && (
        <FlatList
          data={filteredTopics}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.topicList}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.topicItem} activeOpacity={0.7}>
              <Text style={styles.topicIcon}>{item.icon}</Text>
              <View style={styles.topicInfo}>
                <Text style={styles.topicName}>{item.name}</Text>
                <Text style={styles.topicCount}>
                  {formatCount(item.videoCount)} videos
                </Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No topics found</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
    gap: Layout.spacing.sm,
  },
  tab: {
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.radius.full,
    backgroundColor: Colors.surfaceLight,
  },
  activeTab: {
    backgroundColor: Colors.accent,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
  activeTabText: {
    color: Colors.white,
  },
  videoGrid: {
    paddingHorizontal: Layout.spacing.lg,
  },
  videoRow: {
    gap: COLUMN_GAP,
    marginBottom: Layout.spacing.lg,
  },
  videoItem: {
    width: COLUMN_WIDTH,
  },
  videoThumbnail: {
    width: '100%',
    height: COLUMN_WIDTH * 1.4,
    borderRadius: Layout.radius.md,
  },
  videoCaption: {
    color: Colors.text,
    fontSize: Layout.fontSize.xs,
    marginTop: Layout.spacing.xs,
    lineHeight: 16,
  },
  videoMeta: {
    color: Colors.textTertiary,
    fontSize: 11,
    marginTop: 2,
  },
  userList: {
    paddingHorizontal: Layout.spacing.lg,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.md,
    gap: Layout.spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userDisplayName: {
    color: Colors.text,
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  userUsername: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.xs,
    marginTop: 2,
  },
  topicList: {
    paddingHorizontal: Layout.spacing.lg,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.md,
    gap: Layout.spacing.lg,
  },
  topicIcon: {
    fontSize: 28,
  },
  topicInfo: {
    flex: 1,
  },
  topicName: {
    color: Colors.text,
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  topicCount: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.xs,
    marginTop: 2,
  },
  emptyText: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.md,
    textAlign: 'center',
    paddingVertical: Layout.spacing.xxxl,
  },
});
