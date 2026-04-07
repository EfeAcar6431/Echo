import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../shared/Avatar';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Comment } from '../../types';
import { timeAgo, formatCount } from '../../utils/formatters';

interface CommentItemProps {
  comment: Comment;
  onLike: () => void;
  onReply: () => void;
}

export function CommentItem({ comment, onLike, onReply }: CommentItemProps) {
  return (
    <View style={styles.container}>
      <Avatar uri={comment.user.avatarUrl} size="sm" />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.username}>@{comment.user.username}</Text>
          <Text style={styles.time}>{timeAgo(comment.createdAt)}</Text>
        </View>
        <Text style={styles.text}>{comment.text}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={onReply} style={styles.replyButton}>
            <Text style={styles.replyText}>Reply</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={onLike} style={styles.likeButton}>
        <Ionicons
          name={comment.isLiked ? 'heart' : 'heart-outline'}
          size={16}
          color={comment.isLiked ? Colors.heart : Colors.textTertiary}
        />
        <Text style={styles.likeCount}>{formatCount(comment.likesCount)}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
    gap: Layout.spacing.md,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.sm,
    marginBottom: 2,
  },
  username: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.xs,
    fontWeight: '600',
  },
  time: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
  },
  text: {
    color: Colors.text,
    fontSize: Layout.fontSize.sm,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    marginTop: Layout.spacing.xs,
  },
  replyButton: {
    paddingVertical: 2,
  },
  replyText: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    fontWeight: '600',
  },
  likeButton: {
    alignItems: 'center',
    paddingTop: Layout.spacing.md,
  },
  likeCount: {
    color: Colors.textTertiary,
    fontSize: 10,
    marginTop: 2,
  },
});
