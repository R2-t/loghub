/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform, StyleSheet } from 'react-native';

const tintColorLight = '#ff6b35';
const tintColorDark = '#ff8c5a';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    headerBackground: 'rgb(242, 242, 242)',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    primary: '#ff6b35',
    black: '#000',
    white: '#fff',
    gray100: '#f9f9f9',
    gray200: '#f5f5f5',
    gray300: '#e0e0e0',
    gray400: '#999',
    gray500: '#666',
    gray600: '#333',
    blue: '#4a90e2',
    green: '#4caf50',
    overlayLight: 'rgba(255, 255, 255, 0.3)',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    headerBackground: 'rgb(1, 1, 1)',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    primary: '#ff8c5a',
    black: '#000',
    white: '#fff',
    gray100: '#2a2a2a',
    gray200: '#1e1e1e',
    gray300: '#3a3a3a',
    gray400: '#888',
    gray500: '#aaa',
    gray600: '#ccc',
    blue: '#5fa3ff',
    green: '#66bb6a',
    overlayLight: 'rgba(255, 255, 255, 0.15)',
  },
};

export const colors = {
  primary: '#ff6b35',
  black: '#000',
  white: '#fff',
  gray100: '#f9f9f9',
  gray200: '#f5f5f5',
  gray300: '#e0e0e0',
  gray400: '#999',
  gray500: '#666',
  gray600: '#333',
  blue: '#4a90e2',
  green: '#4caf50',
  overlayLight: 'rgba(255, 255, 255, 0.3)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const borderRadius = {
  sm: 4,
  md: 12,
  lg: 20,
  xl: 24,
  full: 999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    color: colors.black,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: colors.black,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: colors.black,
  },
  body: {
    fontSize: 16,
    color: colors.gray500,
  },
  bodySmall: {
    fontSize: 14,
    color: colors.gray500,
  },
  caption: {
    fontSize: 12,
    color: colors.gray400,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});


export const globalStyles = StyleSheet.create({
  shadow: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
  },
});
