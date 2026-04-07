import React, { useEffect } from 'react';
import { StyleSheet, Text, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface FloatingReactionProps {
  content: string;
  type: 'emoji' | 'gif';
}

export function FloatingReaction({ content, type }: FloatingReactionProps) {
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0.3);

  useEffect(() => {
    const startX = SCREEN_WIDTH / 2 - 20 + (Math.random() - 0.5) * 100;
    translateX.value = startX;

    scale.value = withSequence(
      withTiming(1.2, { duration: 150, easing: Easing.out(Easing.back(2)) }),
      withTiming(1, { duration: 100 })
    );

    translateY.value = withTiming(-SCREEN_HEIGHT * 0.5, {
      duration: 1800,
      easing: Easing.out(Easing.cubic),
    });

    translateX.value = withTiming(startX + (Math.random() - 0.5) * 80, {
      duration: 1800,
      easing: Easing.inOut(Easing.sin),
    });

    opacity.value = withSequence(
      withTiming(1, { duration: 1200 }),
      withTiming(0, { duration: 600 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={styles.emoji}>{content}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: SCREEN_HEIGHT * 0.3,
    zIndex: 1000,
  },
  emoji: {
    fontSize: 40,
  },
});
