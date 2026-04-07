import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../components/shared/Avatar';
import { Colors } from '../constants/colors';
import { Layout } from '../constants/layout';
import { CURRENT_USER } from '../constants/mockData';

export default function EditProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [displayName, setDisplayName] = useState(CURRENT_USER.displayName);
  const [username, setUsername] = useState(CURRENT_USER.username);
  const [bio, setBio] = useState(CURRENT_USER.bio);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.avatarSection}>
          <Avatar uri={CURRENT_USER.avatarUrl} size="xl" />
          <TouchableOpacity style={styles.changePhotoButton}>
            <Text style={styles.changePhotoText}>Change photo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formSection}>
          <FormField
            label="Display Name"
            value={displayName}
            onChangeText={setDisplayName}
            maxLength={30}
          />
          <FormField
            label="Username"
            value={username}
            onChangeText={setUsername}
            prefix="@"
            maxLength={20}
          />
          <FormField
            label="Bio"
            value={bio}
            onChangeText={setBio}
            multiline
            maxLength={150}
          />
        </View>
      </ScrollView>
    </View>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  prefix,
  multiline,
  maxLength,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  prefix?: string;
  multiline?: boolean;
  maxLength?: number;
}) {
  return (
    <View style={fieldStyles.container}>
      <Text style={fieldStyles.label}>{label}</Text>
      <View style={fieldStyles.inputRow}>
        {prefix && <Text style={fieldStyles.prefix}>{prefix}</Text>}
        <TextInput
          style={[
            fieldStyles.input,
            multiline && fieldStyles.multilineInput,
          ]}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          maxLength={maxLength}
        />
      </View>
      {maxLength && (
        <Text style={fieldStyles.charCount}>
          {value.length}/{maxLength}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    color: Colors.text,
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
  },
  cancelText: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.md,
  },
  saveText: {
    color: Colors.accent,
    fontSize: Layout.fontSize.md,
    fontWeight: '700',
  },
  content: {
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: Layout.spacing.xxl,
  },
  changePhotoButton: {
    marginTop: Layout.spacing.md,
  },
  changePhotoText: {
    color: Colors.accent,
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  formSection: {
    paddingHorizontal: Layout.spacing.xl,
  },
});

const fieldStyles = StyleSheet.create({
  container: {
    marginBottom: Layout.spacing.xl,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Layout.spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingBottom: Layout.spacing.sm,
  },
  prefix: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.md,
    marginRight: 2,
    paddingTop: 2,
  },
  input: {
    flex: 1,
    color: Colors.text,
    fontSize: Layout.fontSize.md,
  },
  multilineInput: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  charCount: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    textAlign: 'right',
    marginTop: Layout.spacing.xs,
  },
});
