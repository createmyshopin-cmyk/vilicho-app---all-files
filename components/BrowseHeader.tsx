import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { Theme } from '../constants/Theme';

export const BrowseHeader: React.FC = () => {
  return (
    <BlurView intensity={80} tint="dark" style={styles.container}>
      <Text style={styles.title}>Discover</Text>
      <Pressable style={({ pressed }) => [styles.avatarContainer, pressed && styles.avatarPressed]}>
        <Image 
          source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaPD1hWsAMg2LSkhfqA0a3kUTHUexh-KM1ay-Xho-RzZHWwj-Kh2Ji5CbKEPX-MxVGGnyygbXFq5dszEQQDFPEYl-pUNM4kSssn44XTTJELbLPKgUIQkpd5hy9RZ_5B6dwsuV7B41OK0o1gJ1GkgJkYohRVS-QcQC8JGdguz3dEbsoQBNMCuSPyPQU0fJtusdOHwYJroBJJTqHcovpOfXuo1bj8TDymBdWQ2U7wD35Ctz3eyT1l3wr8J26tqN8CHTXcIvSpJH1WTE' }} 
          style={styles.avatar} 
        />
      </Pressable>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.md,
    paddingTop: 60, // approximate safe area top
    paddingBottom: Theme.spacing.md,
    backgroundColor: 'rgba(8, 14, 26, 0.8)',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    fontFamily: Theme.typography.headline,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: Theme.borderRadius.full,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(66, 72, 85, 0.15)', // outlineVariant low opacity
    backgroundColor: Theme.colors.surfaceContainerHigh,
  },
  avatarPressed: {
    opacity: 0.8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
