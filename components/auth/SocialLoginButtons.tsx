import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';

interface SocialLoginButtonsProps {
  onApplePress: () => void;
  onGooglePress: () => void;
}

export function SocialLoginButtons({
  onApplePress,
  onGooglePress,
}: SocialLoginButtonsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.dividerRow}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or continue with</Text>
        <View style={styles.dividerLine} />
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={styles.socialButton}
          onPress={onApplePress}
          activeOpacity={0.7}
        >
          <Ionicons name="logo-apple" size={22} color={Colors.white} />
          <Text style={styles.socialText}>Apple</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.socialButton}
          onPress={onGooglePress}
          activeOpacity={0.7}
        >
          <Ionicons name="logo-google" size={20} color={Colors.white} />
          <Text style={styles.socialText}>Google</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Layout.spacing.xl,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  dividerText: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.sm,
    marginHorizontal: Layout.spacing.lg,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceLight,
    height: 52,
    borderRadius: Layout.radius.md,
    gap: Layout.spacing.sm,
  },
  socialText: {
    color: Colors.text,
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
});
