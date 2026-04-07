import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Layout = {
  window: { width, height },
  isSmallDevice: width < 375,

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    xxxl: 48,
  },

  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },

  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  iconSize: {
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
  },

  avatar: {
    sm: 32,
    md: 40,
    lg: 56,
    xl: 80,
  },

  tabBar: {
    height: 80,
  },

  actionBar: {
    iconSize: 28,
    spacing: 20,
  },
} as const;
