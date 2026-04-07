import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  uri?: string | null;
  size?: AvatarSize;
  onPress?: () => void;
  showBorder?: boolean;
}

const sizeMap: Record<AvatarSize, number> = {
  sm: Layout.avatar.sm,
  md: Layout.avatar.md,
  lg: Layout.avatar.lg,
  xl: Layout.avatar.xl,
};

export function Avatar({ uri, size = 'md', onPress, showBorder = false }: AvatarProps) {
  const dimension = sizeMap[size];

  const content = (
    <View
      style={[
        styles.container,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
        },
        showBorder && styles.border,
      ]}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={{
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
          }}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <Ionicons
          name="person"
          size={dimension * 0.5}
          color={Colors.textTertiary}
        />
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  border: {
    borderWidth: 2,
    borderColor: Colors.accent,
  },
});
