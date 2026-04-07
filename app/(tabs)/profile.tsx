import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { ProfileHeader } from '../../components/profile/ProfileHeader';
import { VideoGrid } from '../../components/profile/VideoGrid';
import { CURRENT_USER, MOCK_VIDEOS } from '../../constants/mockData';

type ProfileTab = 'videos' | 'liked';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<ProfileTab>('videos');

  const userVideos = MOCK_VIDEOS.slice(0, 6);
  const likedVideos = MOCK_VIDEOS.filter((v) => v.isLiked);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <View style={styles.topBarSpacer} />
        <Text style={styles.topBarTitle}>@{CURRENT_USER.username}</Text>
        <TouchableOpacity
          onPress={() => router.push('/settings')}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="menu-outline" size={26} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ProfileHeader
          user={CURRENT_USER}
          isOwnProfile
          onEditProfile={() => router.push('/edit-profile')}
        />

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'videos' && styles.activeTab]}
            onPress={() => setActiveTab('videos')}
          >
            <Ionicons
              name="grid-outline"
              size={20}
              color={activeTab === 'videos' ? Colors.white : Colors.textTertiary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'liked' && styles.activeTab]}
            onPress={() => setActiveTab('liked')}
          >
            <Ionicons
              name="heart-outline"
              size={20}
              color={activeTab === 'liked' ? Colors.white : Colors.textTertiary}
            />
          </TouchableOpacity>
        </View>

        <VideoGrid videos={activeTab === 'videos' ? userVideos : likedVideos} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
  },
  topBarSpacer: {
    width: 26,
  },
  topBarTitle: {
    color: Colors.text,
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: Colors.transparent,
  },
  activeTab: {
    borderBottomColor: Colors.white,
  },
});
