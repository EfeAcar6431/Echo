import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Layout } from '../../constants/layout';
import { AuthInput } from '../../components/auth/AuthInput';
import { Button } from '../../components/shared/Button';
import { SocialLoginButtons } from '../../components/auth/SocialLoginButtons';
import { useAuthStore } from '../../store/useAuthStore';

export default function SignUpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signup, isLoading, skipAuth } = useAuthStore();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    signup(username, email, password);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Join the Echo community</Text>
        </View>

        <View style={styles.form}>
          <AuthInput
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            icon="at-outline"
          />
          <AuthInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            icon="mail-outline"
          />
          <AuthInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            icon="lock-closed-outline"
          />

          <Text style={styles.passwordHint}>
            Must be at least 8 characters with a number and symbol
          </Text>

          <Button
            title="Sign up"
            onPress={handleSignUp}
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
            style={{ marginTop: Layout.spacing.md }}
          />

          <SocialLoginButtons
            onApplePress={skipAuth}
            onGooglePress={skipAuth}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
            <Text style={styles.footerLink}>Log in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Layout.spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Layout.spacing.xxl,
  },
  header: {
    marginBottom: Layout.spacing.xxxl,
  },
  title: {
    fontSize: Layout.fontSize.xxxl,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: Layout.spacing.sm,
  },
  subtitle: {
    fontSize: Layout.fontSize.lg,
    color: Colors.textSecondary,
  },
  form: {
    flex: 1,
  },
  passwordHint: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    marginTop: -Layout.spacing.sm,
    marginBottom: Layout.spacing.lg,
    marginLeft: Layout.spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Layout.spacing.xxl,
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.md,
  },
  footerLink: {
    color: Colors.accent,
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
});
