import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Avatar } from '../../components/shared/Avatar';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { MOCK_NOTIFICATIONS } from '../../constants/mockData';
import { Notification } from '../../types';
import { timeAgo } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

function categorizeNotifications(notifications: Notification[]) {
  const now = new Date();
  const today: Notification[] = [];
  const thisWeek: Notification[] = [];
  const earlier: Notification[] = [];

  notifications.forEach((n) => {
    const date = new Date(n.createdAt);
    const diffMs = now.getTime() - date.getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffDays < 1) {
      today.push(n);
    } else if (diffDays < 7) {
      thisWeek.push(n);
    } else {
      earlier.push(n);
    }
  });

  const sections = [];
  if (today.length > 0) sections.push({ title: 'Today', data: today });
  if (thisWeek.length > 0) sections.push({ title: 'This Week', data: thisWeek });
  if (earlier.length > 0) sections.push({ title: 'Earlier', data: earlier });
  return sections;
}

const notificationIcon: Record<string, keyof typeof Ionicons.glyphMap> = {
  follow: 'person-add',
  like: 'heart',
  comment: 'chatbubble',
  reaction: 'sparkles',
  mention: 'at',
};

const notificationColor: Record<string, string> = {
  follow: Colors.accent,
  like: Colors.heart,
  comment: Colors.success,
  reaction: Colors.warning,
  mention: Colors.accentLight,
};

export default function InboxScreen() {
  const insets = useSafeAreaInsets();
  const sections = categorizeNotifications(MOCK_NOTIFICATIONS);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Inbox</Text>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.notifItem, !item.isRead && styles.unread]}
            activeOpacity={0.7}
          >
            <View style={styles.notifLeft}>
              <View style={styles.avatarWrapper}>
                <Avatar uri={item.user.avatarUrl} size="md" />
                <View
                  style={[
                    styles.typeIcon,
                    { backgroundColor: notificationColor[item.type] },
                  ]}
                >
                  <Ionicons
                    name={notificationIcon[item.type]}
                    size={10}
                    color={Colors.white}
                  />
                </View>
              </View>
            </View>

            <View style={styles.notifContent}>
              <Text style={styles.notifText}>
                <Text style={styles.notifUsername}>
                  {item.user.displayName}
                </Text>{' '}
                {item.text}
              </Text>
              <Text style={styles.notifTime}>{timeAgo(item.createdAt)}</Text>
            </View>

            {item.thumbnailUrl && (
              <Image
                source={{ uri: item.thumbnailUrl }}
                style={styles.notifThumbnail}
                contentFit="cover"
              />
            )}
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
  },
  title: {
    color: Colors.text,
    fontSize: Layout.fontSize.xxl,
    fontWeight: '800',
  },
  listContent: {
    paddingBottom: Layout.tabBar.height + 20,
  },
  sectionHeader: {
    paddingHorizontal: Layout.spacing.lg,
    paddingTop: Layout.spacing.xl,
    paddingBottom: Layout.spacing.sm,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
    gap: Layout.spacing.md,
  },
  unread: {
    backgroundColor: 'rgba(139, 92, 246, 0.05)',
  },
  notifLeft: {},
  avatarWrapper: {
    position: 'relative',
  },
  typeIcon: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  notifContent: {
    flex: 1,
  },
  notifText: {
    color: Colors.text,
    fontSize: Layout.fontSize.sm,
    lineHeight: 18,
  },
  notifUsername: {
    fontWeight: '700',
  },
  notifTime: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    marginTop: 2,
  },
  notifThumbnail: {
    width: 44,
    height: 44,
    borderRadius: Layout.radius.sm,
  },
});
