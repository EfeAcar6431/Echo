import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Avatar } from '../shared/Avatar';
import { Button } from '../shared/Button';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { User } from '../../types';
import { formatCount } from '../../utils/formatters';
import { useProfileStore } from '../../store/useProfileStore';

interface ProfileHeaderProps {
  user: User;
  isOwnProfile: boolean;
  onEditProfile?: () => void;
  onFollowers?: () => void;
  onFollowing?: () => void;
}

export function ProfileHeader({
  user,
  isOwnProfile,
  onEditProfile,
  onFollowers,
  onFollowing,
}: ProfileHeaderProps) {
  const { isFollowing, toggleFollow } = useProfileStore();
  const following = isFollowing(user.id);

  return (
    <View style={styles.container}>
      <Avatar uri={user.avatarUrl} size="xl" />

      <Text style={styles.displayName}>{user.displayName}</Text>
      <Text style={styles.username}>@{user.username}</Text>

      <View style={styles.statsRow}>
        <StatItem
          value={formatCount(user.followingCount)}
          label="Following"
          onPress={onFollowing}
        />
        <View style={styles.statDivider} />
        <StatItem
          value={formatCount(user.followersCount)}
          label="Followers"
          onPress={onFollowers}
        />
        <View style={styles.statDivider} />
        <StatItem value={formatCount(user.likesCount)} label="Likes" />
      </View>

      <View style={styles.actionRow}>
        {isOwnProfile ? (
          <Button
            title="Edit profile"
            onPress={onEditProfile || (() => {})}
            variant="outline"
            size="md"
            style={styles.actionButton}
          />
        ) : (
          <>
            <Button
              title={following ? 'Following' : 'Follow'}
              onPress={() => toggleFollow(user.id)}
              variant={following ? 'outline' : 'primary'}
              size="md"
              style={styles.actionButton}
            />
            <Button
              title="Message"
              onPress={() => {}}
              variant="outline"
              size="md"
              style={styles.actionButtonSmall}
            />
          </>
        )}
      </View>

      {user.bio ? <Text style={styles.bio}>{user.bio}</Text> : null}
    </View>
  );
}

function StatItem({
  value,
  label,
  onPress,
}: {
  value: string;
  label: string;
  onPress?: () => void;
}) {
  const Wrapper = onPress ? require('react-native').TouchableOpacity : View;
  return (
    <Wrapper onPress={onPress} style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.xl,
    paddingTop: Layout.spacing.lg,
    paddingBottom: Layout.spacing.xl,
  },
  displayName: {
    color: Colors.text,
    fontSize: Layout.fontSize.xl,
    fontWeight: '700',
    marginTop: Layout.spacing.md,
  },
  username: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.sm,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Layout.spacing.xl,
    gap: Layout.spacing.xl,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: Colors.text,
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.xs,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 20,
    backgroundColor: Colors.border,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: Layout.spacing.xl,
    gap: Layout.spacing.md,
  },
  actionButton: {
    minWidth: 160,
  },
  actionButtonSmall: {
    minWidth: 100,
  },
  bio: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.sm,
    textAlign: 'center',
    marginTop: Layout.spacing.lg,
    lineHeight: 20,
  },
});
