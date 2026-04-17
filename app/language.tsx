import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Theme } from '../constants/Theme';
import { LANGUAGE_OPTIONS, type LanguageCode, setPreferredLanguage } from '../lib/onboarding-preferences';

const { width } = Dimensions.get('window');

export default function LanguageScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<LanguageCode>('ml');

  const handleContinue = useCallback(async () => {
    await setPreferredLanguage(selected);
    router.push('/gender');
  }, [router, selected]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View style={[styles.glowTop, { top: '-10%', right: '-5%' }]} />
        <View style={[styles.glowBottom, { bottom: '10%', left: '-10%' }]} />
      </View>

      <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}>
        <View style={styles.headerRow}>
          <Pressable
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            onPress={() => router.back()}
            hitSlop={12}
          >
            <MaterialIcons name="arrow-back" size={24} color={Theme.colors.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Language</Text>
        </View>
        <View style={styles.headerDivider} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            Choose your{'\n'}
            <Text style={styles.heroGradientWord}>Communication</Text> voice.
          </Text>
          <Text style={styles.heroSubtitle}>
            Select your preferred language to customize your experience on The Velvet Stage.
          </Text>
        </View>

        <View style={styles.list}>
          {LANGUAGE_OPTIONS.map((opt) => {
            const isSel = selected === opt.code;
            return (
              <Pressable
                key={opt.code}
                onPress={() => setSelected(opt.code)}
                style={({ pressed }) => [
                  styles.card,
                  isSel ? styles.cardSelected : styles.cardIdle,
                  pressed && !isSel && styles.cardPressed,
                ]}
              >
                {isSel ? (
                  <View style={styles.checkWrap}>
                    <MaterialIcons name="check-circle" size={28} color={Theme.colors.primary} />
                  </View>
                ) : null}
                <View style={styles.cardTextCol}>
                  <Text style={styles.cardTitle}>{opt.labelEnglish}</Text>
                  <Text
                    style={[
                      styles.cardNative,
                      isSel ? styles.cardNativeSelected : styles.cardNativeIdle,
                    ]}
                  >
                    {opt.labelNative}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.decor}>
          <View style={styles.decorOrb} />
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: Math.max(insets.bottom, 24),
            paddingTop: 24,
          },
        ]}
      >
        <Pressable
          onPress={handleContinue}
          style={({ pressed }) => [styles.continueOuter, pressed && styles.pressed]}
        >
          <LinearGradient
            colors={[Theme.colors.primary, Theme.colors.primaryDim]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.continueGradient}
          >
            <Text style={styles.continueText}>Continue</Text>
            <MaterialIcons name="arrow-forward" size={20} color="#ffffff" />
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
  },
  glowTop: {
    position: 'absolute',
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: 'rgba(186,158,255,0.05)',
  },
  glowBottom: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(132,85,239,0.05)',
  },
  header: {
    backgroundColor: Theme.colors.surface,
    zIndex: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  backButton: {
    marginLeft: -8,
    padding: 8,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  headerTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.primary,
    letterSpacing: -0.3,
  },
  headerDivider: {
    height: 1,
    backgroundColor: '#131a28',
    opacity: 0.2,
    width: '100%',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 160,
    maxWidth: 672,
    width: '100%',
    alignSelf: 'center',
  },
  hero: {
    marginBottom: 48,
  },
  heroTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: width > 400 ? 40 : 34,
    fontWeight: '800',
    color: Theme.colors.onSurface,
    letterSpacing: -0.5,
    lineHeight: width > 400 ? 46 : 40,
    marginBottom: 16,
  },
  heroGradientWord: {
    color: Theme.colors.primary,
  },
  heroSubtitle: {
    fontFamily: Theme.typography.body,
    fontSize: 18,
    color: Theme.colors.onSurfaceVariant,
    maxWidth: 400,
    lineHeight: 26,
  },
  list: {
    gap: 16,
  },
  card: {
    borderRadius: Theme.borderRadius.DEFAULT,
    padding: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  cardIdle: {
    backgroundColor: Theme.colors.surfaceContainerLow,
  },
  cardSelected: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 6,
  },
  cardPressed: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
  },
  checkWrap: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 2,
  },
  cardTextCol: {
    gap: 4,
  },
  cardTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 24,
    fontWeight: '700',
    color: Theme.colors.onSurface,
  },
  cardNative: {
    fontFamily: Theme.typography.body,
    fontSize: 18,
  },
  cardNativeSelected: {
    color: Theme.colors.primaryFixedDim,
    opacity: 0.9,
  },
  cardNativeIdle: {
    color: Theme.colors.onSurfaceVariant,
  },
  decor: {
    marginTop: 64,
    alignItems: 'center',
    opacity: 0.2,
  },
  decorOrb: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Theme.colors.surfaceVariant,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(8,14,26,0.85)',
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -20 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 24,
  },
  continueOuter: {
    width: '100%',
    paddingHorizontal: 24,
    maxWidth: 672,
  },
  continueGradient: {
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  continueText: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    color: '#ffffff',
  },
});
