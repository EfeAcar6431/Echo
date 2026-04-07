import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { Button } from '../../components/shared/Button';
import { SocialLoginButtons } from '../../components/auth/SocialLoginButtons';
import { useAuthStore } from '../../store/useAuthStore';

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const skipAuth = useAuthStore((s) => s.skipAuth);

  return (
    <LinearGradient
      colors={['#1a0a2e', '#0A0A0A', '#0A0A0A']}
      style={styles.container}
    >
      <View style={[styles.content, { paddingTop: insets.top + 60 }]}>
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={[Colors.accent, Colors.accentLight]}
              style={styles.logoGradient}
            >
              <Text style={styles.logoIcon}>E</Text>
            </LinearGradient>
          </View>
          <Text style={styles.title}>Echo</Text>
          <Text style={styles.subtitle}>
            Discover, create, and share{'\n'}short videos that resonate
          </Text>
        </View>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
          <Button
            title="Create account"
            onPress={() => router.push('/(auth)/signup')}
            variant="primary"
            size="lg"
            fullWidth
          />
          <Button
            title="Log in"
            onPress={() => router.push('/(auth)/login')}
            variant="outline"
            size="lg"
            fullWidth
            style={{ marginTop: Layout.spacing.md }}
          />

          <SocialLoginButtons
            onApplePress={skipAuth}
            onGooglePress={skipAuth}
          />

          <Text style={styles.terms}>
            By continuing, you agree to our{' '}
            <Text style={styles.link}>Terms of Service</Text> and{' '}
            <Text style={styles.link}>Privacy Policy</Text>
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Layout.spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: Layout.spacing.xl,
  },
  logoGradient: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    fontSize: 40,
    fontWeight: '800',
    color: Colors.white,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: Layout.spacing.md,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: Layout.fontSize.lg,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    gap: 0,
  },
  terms: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    textAlign: 'center',
    marginTop: Layout.spacing.xl,
    lineHeight: 16,
  },
  link: {
    color: Colors.accent,
  },
});
