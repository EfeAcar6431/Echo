import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { ReactionBar } from './ReactionBar';
import { GifPicker } from './GifPicker';

interface ReactionSheetProps {
  visible: boolean;
  onClose: () => void;
  onReaction: (content: string, type: 'emoji' | 'gif') => void;
}

type Tab = 'emoji' | 'gif';

export function ReactionSheet({ visible, onClose, onReaction }: ReactionSheetProps) {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['50%', '75%'], []);
  const [activeTab, setActiveTab] = useState<Tab>('emoji');

  const handleSheetChanges = useCallback(
    (index: number) => {
      if (index === -1) {
        onClose();
      }
    },
    [onClose]
  );

  if (!visible) return null;

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      onChange={handleSheetChanges}
      enablePanDownToClose
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}
    >
      <BottomSheetView style={styles.content}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'emoji' && styles.activeTab]}
            onPress={() => setActiveTab('emoji')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'emoji' && styles.activeTabText,
              ]}
            >
              Emoji
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'gif' && styles.activeTab]}
            onPress={() => setActiveTab('gif')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'gif' && styles.activeTabText,
              ]}
            >
              GIFs
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'emoji' ? (
          <View style={styles.emojiContainer}>
            <ReactionBar
              onEmojiPress={(emoji) => {
                onReaction(emoji, 'emoji');
                onClose();
              }}
            />
          </View>
        ) : (
          <GifPicker
            onGifSelect={(url) => {
              onReaction(url, 'gif');
              onClose();
            }}
          />
        )}
      </BottomSheetView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Layout.radius.xl,
    borderTopRightRadius: Layout.radius.xl,
  },
  indicator: {
    backgroundColor: Colors.textTertiary,
    width: 36,
  },
  content: {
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
  emojiContainer: {
    paddingTop: Layout.spacing.md,
  },
});
