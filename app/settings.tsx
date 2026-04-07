import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Layout } from '../constants/layout';
import { useAuthStore } from '../store/useAuthStore';

interface SettingsItem {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  color?: string;
  showChevron?: boolean;
}

interface SettingsSection {
  title: string;
  items: SettingsItem[];
}

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const logout = useAuthStore((s) => s.logout);

  const sections: SettingsSection[] = [
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline',
          label: 'Edit Profile',
          onPress: () => router.push('/edit-profile'),
          showChevron: true,
        },
        {
          icon: 'shield-checkmark-outline',
          label: 'Security',
          onPress: () => {},
          showChevron: true,
        },
        {
          icon: 'key-outline',
          label: 'Password',
          onPress: () => {},
          showChevron: true,
        },
      ],
    },
    {
      title: 'Privacy',
      items: [
        {
          icon: 'lock-closed-outline',
          label: 'Private Account',
          onPress: () => {},
          showChevron: true,
        },
        {
          icon: 'eye-off-outline',
          label: 'Blocked Accounts',
          onPress: () => {},
          showChevron: true,
        },
        {
          icon: 'download-outline',
          label: 'Download Data',
          onPress: () => {},
          showChevron: true,
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: 'notifications-outline',
          label: 'Push Notifications',
          onPress: () => {},
          showChevron: true,
        },
        {
          icon: 'mail-outline',
          label: 'Email Notifications',
          onPress: () => {},
          showChevron: true,
        },
      ],
    },
    {
      title: 'About',
      items: [
        {
          icon: 'information-circle-outline',
          label: 'About Echo',
          onPress: () => {},
          showChevron: true,
        },
        {
          icon: 'document-text-outline',
          label: 'Terms of Service',
          onPress: () => {},
          showChevron: true,
        },
        {
          icon: 'shield-outline',
          label: 'Privacy Policy',
          onPress: () => {},
          showChevron: true,
        },
      ],
    },
    {
      title: '',
      items: [
        {
          icon: 'log-out-outline',
          label: 'Log Out',
          onPress: () => {
            Alert.alert('Log Out', 'Are you sure you want to log out?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Log Out',
                style: 'destructive',
                onPress: () => logout(),
              },
            ]);
          },
          color: Colors.error,
        },
      ],
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sections.map((section, sIdx) => (
          <View key={sIdx} style={styles.section}>
            {section.title ? (
              <Text style={styles.sectionTitle}>{section.title}</Text>
            ) : null}
            <View style={styles.sectionCard}>
              {section.items.map((item, iIdx) => (
                <TouchableOpacity
                  key={iIdx}
                  style={[
                    styles.item,
                    iIdx < section.items.length - 1 && styles.itemBorder,
                  ]}
                  onPress={item.onPress}
                  activeOpacity={0.6}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={item.color || Colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.itemLabel,
                      item.color ? { color: item.color } : null,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {item.showChevron && (
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={Colors.textTertiary}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.version}>Echo v1.0.0</Text>
      </ScrollView>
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
  },
  headerTitle: {
    color: Colors.text,
    fontSize: Layout.fontSize.lg,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    marginBottom: Layout.spacing.lg,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: Layout.fontSize.xs,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: Layout.spacing.xl,
    marginBottom: Layout.spacing.sm,
  },
  sectionCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: Layout.spacing.lg,
    borderRadius: Layout.radius.lg,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: 14,
    gap: Layout.spacing.md,
  },
  itemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  itemLabel: {
    flex: 1,
    color: Colors.text,
    fontSize: Layout.fontSize.md,
  },
  version: {
    color: Colors.textTertiary,
    fontSize: Layout.fontSize.xs,
    textAlign: 'center',
    marginTop: Layout.spacing.xl,
  },
});
