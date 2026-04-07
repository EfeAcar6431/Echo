import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

const PLACEHOLDER_GIFS = [
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHJxMHd5Z2RyYnN0NzFwbGx0OHVhY3J4dnV2MnRheXM0Y2RqcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0MYt5jPR6QX5pnqM/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGZ4Y2x0dzFtd2Q1OGRjNjFsYWNhN2UxMGJ5a3R4bnhoMzZuciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xT0xeJpnrWC3XWblEk/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHFqMnNhbWh1c3FvN2R4dGhtaWNhbXlpbXJyM3k5Y3FlZXN6ZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKMt1VVNkHV2PaE/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjZ0dWlhYnRocWVlaHJ3Y3p0NjRiZXQ1Ymc4OWl4bWh3ZGxjZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l3q2K5jinAlChoCLS/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2RiZ3h6YjFvd3JqOWRhYnV0ZGRlZ3JydGluMGNheWk5NmVqYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/artj92V8o75VPL7AeQ/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmhpeXR3Y2p3Z3MzMnl1ZGR0ZDZtOTFpZnk2dTdob2l6NmhvZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0HlBO7eyXzSZkJri/giphy.gif',
];

const COLUMN_COUNT = 2;
const GAP = 8;
const ITEM_WIDTH =
  (Dimensions.get('window').width - Layout.spacing.lg * 2 - GAP * (COLUMN_COUNT - 1)) /
  COLUMN_COUNT;

interface GifPickerProps {
  onGifSelect: (gifUrl: string) => void;
}

export function GifPicker({ onGifSelect }: GifPickerProps) {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={Colors.textTertiary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search GIFs..."
          placeholderTextColor={Colors.textTertiary}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={PLACEHOLDER_GIFS}
        numColumns={COLUMN_COUNT}
        keyExtractor={(_, i) => i.toString()}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.gifItem}
            onPress={() => onGifSelect(item)}
            activeOpacity={0.7}
          >
            <Image
              source={{ uri: item }}
              style={styles.gifImage}
              contentFit="cover"
              transition={200}
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceLighter,
    borderRadius: Layout.radius.md,
    paddingHorizontal: Layout.spacing.md,
    marginHorizontal: Layout.spacing.lg,
    marginBottom: Layout.spacing.lg,
    height: 40,
    gap: Layout.spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: Colors.text,
    fontSize: Layout.fontSize.sm,
  },
  grid: {
    paddingHorizontal: Layout.spacing.lg,
  },
  row: {
    gap: GAP,
    marginBottom: GAP,
  },
  gifItem: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH * 0.75,
    borderRadius: Layout.radius.sm,
    overflow: 'hidden',
  },
  gifImage: {
    width: '100%',
    height: '100%',
  },
});
