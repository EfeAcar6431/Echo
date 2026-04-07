import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Button } from '../../components/shared/Button';

type CreateMode = 'camera' | 'post';

export default function CreateScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<CreateMode>('camera');
  const [caption, setCaption] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const availableTags = [
    'Comedy', 'Music', 'Food', 'Art', 'Tech',
    'Fitness', 'Nature', 'Pets', 'Gaming', 'Travel',
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  if (mode === 'post') {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.postHeader}>
          <TouchableOpacity onPress={() => setMode('camera')}>
            <Ionicons name="arrow-back" size={24} color={Colors.white} />
          </TouchableOpacity>
          <Text style={styles.postTitle}>New Post</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          style={styles.postContent}
          contentContainerStyle={styles.postContentInner}
        >
          <View style={styles.thumbnailPlaceholder}>
            <Ionicons name="image-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.thumbnailText}>Video preview</Text>
          </View>

          <TextInput
            style={styles.captionInput}
            placeholder="Write a caption..."
            placeholderTextColor={Colors.textTertiary}
            value={caption}
            onChangeText={setCaption}
            multiline
            maxLength={300}
          />
          <Text style={styles.charCount}>{caption.length}/300</Text>

          <Text style={styles.tagSectionTitle}>Add tags</Text>
          <View style={styles.tagsContainer}>
            {availableTags.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[
                  styles.tagChip,
                  selectedTags.includes(tag) && styles.tagChipSelected,
                ]}
                onPress={() => toggleTag(tag)}
              >
                <Text
                  style={[
                    styles.tagText,
                    selectedTags.includes(tag) && styles.tagTextSelected,
                  ]}
                >
                  {tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Button
            title="Post"
            onPress={() => setMode('camera')}
            variant="primary"
            size="lg"
            fullWidth
            style={{ marginTop: Layout.spacing.xxl }}
          />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.cameraContainer}>
        <View style={styles.cameraPlaceholder}>
          <Ionicons name="camera-outline" size={64} color={Colors.textTertiary} />
          <Text style={styles.placeholderText}>Camera preview</Text>
        </View>
      </View>

      <View style={styles.topControls}>
        <TouchableOpacity style={styles.topButton}>
          <Ionicons name="close" size={28} color={Colors.white} />
        </TouchableOpacity>
        <View style={styles.topRight}>
          <TouchableOpacity style={styles.topButton}>
            <Ionicons name="flash-outline" size={24} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topButton}>
            <Ionicons name="timer-outline" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.bottomControls, { paddingBottom: insets.bottom + 100 }]}>
        <TouchableOpacity style={styles.galleryButton}>
          <Ionicons name="images-outline" size={28} color={Colors.white} />
          <Text style={styles.galleryText}>Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.recordButton}
          onPress={() => setMode('post')}
        >
          <LinearGradient
            colors={[Colors.accent, Colors.heart]}
            style={styles.recordGradient}
          >
            <View style={styles.recordInner} />
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.flipButton}>
          <Ionicons name="camera-reverse-outline" size={28} color={Colors.white} />
          <Text style={styles.flipText}>Flip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  cameraContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraPlaceholder: {
    alignItems: 'center',
    gap: Layout.spacing.md,
  },
  placeholderText: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.md,
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.lg,
    paddingTop: Layout.spacing.md,
  },
  topRight: {
    gap: Layout.spacing.lg,
  },
  topButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: Layout.spacing.xxl,
  },
  galleryButton: {
    alignItems: 'center',
    gap: 4,
  },
  galleryText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '500',
  },
  recordButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: Colors.white,
    padding: 4,
  },
  recordGradient: {
    flex: 1,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordInner: {
    width: 24,
    height: 24,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  flipButton: {
    alignItems: 'center',
    gap: 4,
  },
  flipText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '500',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
  },
  postTitle: {
    color: Colors.text,
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
  },
  postContent: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  postContentInner: {
    padding: Layout.spacing.xl,
  },
  thumbnailPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: Colors.surfaceLight,
    borderRadius: Layout.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Layout.spacing.xl,
  },
  thumbnailText: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.sm,
    marginTop: Layout.spacing.sm,
  },
  captionInput: {
    color: Colors.text,
    fontSize: Layout.fontSize.md,
    backgroundColor: Colors.surfaceLight,
    borderRadius: Layout.radius.md,
    padding: Layout.spacing.lg,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  charCount: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    textAlign: 'right',
    marginTop: Layout.spacing.xs,
  },
  tagSectionTitle: {
    color: Colors.text,
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    marginTop: Layout.spacing.xl,
    marginBottom: Layout.spacing.md,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Layout.spacing.sm,
  },
  tagChip: {
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.radius.full,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 1,
    borderColor: Colors.transparent,
  },
  tagChipSelected: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
  },
  tagText: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.sm,
  },
  tagTextSelected: {
    color: Colors.accent,
  },
});
