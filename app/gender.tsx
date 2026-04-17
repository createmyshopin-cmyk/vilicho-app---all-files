import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import firestore from '@react-native-firebase/firestore';

import { Theme } from '../constants/Theme';
import { auth, db } from '../lib/firebase';
import {
  getPreferredLanguage,
  setGenderPreference,
  type GenderPreference,
} from '../lib/onboarding-preferences';

export default function GenderScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [gender, setGender] = useState<GenderPreference | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleContinue = useCallback(async () => {
    if (!gender) return;
    if (!auth || !db) {
      setErrorMsg('Sign in is only available in the mobile app.');
      return;
    }
    const user = auth.currentUser;
    if (!user) {
      setErrorMsg('Session expired. Please sign in again.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const preferredLanguage = (await getPreferredLanguage()) ?? 'en';
      await setGenderPreference(gender);

      await db.collection('users').doc(user.uid).set(
        {
          preferredLanguage,
          gender,
          onboardingComplete: true,
          updatedAt: firestore.FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

      router.replace('/(tabs)/home');
    } catch (e) {
      console.warn('Onboarding gender save:', e);
      setErrorMsg('Could not save. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  }, [gender, router]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View style={[styles.glowTL, { top: '-10%', left: '-10%' }]} />
        <View style={[styles.glowBR, { bottom: '-10%', right: '-10%' }]} />
      </View>

      <View style={[styles.topNav, { paddingTop: Math.max(insets.top, 8) }]}>
        <View style={styles.topNavInner}>
          <Pressable
            style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
            onPress={() => router.back()}
            hitSlop={12}
          >
            <MaterialIcons name="arrow-back" size={24} color={Theme.colors.primary} />
          </Pressable>
          <Text style={styles.topNavTitle}>Onboarding</Text>
          <View style={styles.topNavSpacer} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.main,
          {
            paddingTop: 24,
            paddingBottom: 140 + insets.bottom,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>How do you identify?</Text>
          <Text style={styles.heroBody}>
            We use this to personalize your experience. Your data remains private and secure.
          </Text>
        </View>

        <View style={styles.grid}>
          <Pressable
            onPress={() => setGender('male')}
            style={({ pressed }) => [
              styles.card,
              gender === 'male' ? styles.cardSelected : styles.cardIdle,
              pressed && styles.pressed,
            ]}
          >
            <View style={[styles.iconCircle, gender === 'male' && styles.iconCircleActive]}>
              <MaterialIcons
                name="male"
                size={40}
                color={gender === 'male' ? Theme.colors.primary : Theme.colors.onSurfaceVariant}
              />
            </View>
            <Text style={styles.cardLabel}>Male</Text>
            {gender === 'male' ? (
              <View style={styles.dotHint} />
            ) : (
              <View style={styles.dotHintHidden} />
            )}
          </Pressable>

          <Pressable
            onPress={() => setGender('female')}
            style={({ pressed }) => [
              styles.card,
              gender === 'female' ? styles.cardSelectedFemale : styles.cardIdle,
              pressed && styles.pressed,
            ]}
          >
            {gender === 'female' ? (
              <View style={styles.cardGlow} />
            ) : null}
            <View style={[styles.iconCircle, gender === 'female' && styles.iconCircleActiveFemale]}>
              <MaterialIcons
                name="female"
                size={40}
                color={gender === 'female' ? Theme.colors.primary : Theme.colors.onSurfaceVariant}
              />
            </View>
            <Text style={styles.cardLabel}>Female</Text>
            {gender === 'female' ? (
              <View style={styles.checkBadge}>
                <MaterialIcons name="check" size={16} color={Theme.colors.onPrimary} />
              </View>
            ) : (
              <View style={styles.dotHintHidden} />
            )}
          </Pressable>
        </View>

        <View style={styles.preferRow}>
          <Pressable onPress={() => setGender('unspecified')}>
            <Text style={[styles.preferText, gender === 'unspecified' && styles.preferTextActive]}>
              Prefer not to say
            </Text>
          </Pressable>
        </View>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            paddingBottom: Math.max(insets.bottom, 24),
          },
        ]}
      >
        <Pressable
          onPress={handleContinue}
          disabled={!gender || submitting}
          style={({ pressed }) => [
            styles.ctaWrap,
            (!gender || submitting) && styles.ctaDisabled,
            pressed && gender && !submitting && styles.pressed,
          ]}
        >
          <LinearGradient
            colors={[Theme.colors.primary, Theme.colors.primaryDim]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.ctaGradient, (!gender || submitting) && styles.ctaGradientDisabled]}
          >
            {submitting ? (
              <ActivityIndicator color={Theme.colors.onPrimary} />
            ) : (
              <>
                <Text style={styles.ctaText}>Continue</Text>
                <MaterialIcons name="arrow-forward" size={22} color={Theme.colors.onPrimary} />
              </>
            )}
          </LinearGradient>
        </Pressable>
        <Text style={styles.stepCaption}>Step 4 of 4</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
  },
  glowTL: {
    position: 'absolute',
    width: '40%',
    height: '40%',
    borderRadius: 999,
    backgroundColor: 'rgba(186,158,255,0.05)',
  },
  glowBR: {
    position: 'absolute',
    width: '40%',
    height: '40%',
    borderRadius: 999,
    backgroundColor: 'rgba(94,44,145,0.1)',
  },
  topNav: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    backgroundColor: 'rgba(8,14,26,0.8)',
  },
  topNavInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    height: 56,
    maxWidth: 672,
    width: '100%',
    alignSelf: 'center',
  },
  iconBtn: {
    padding: 8,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  topNavTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.onSurface,
    letterSpacing: -0.3,
  },
  topNavSpacer: {
    width: 40,
  },
  main: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    maxWidth: 512,
    width: '100%',
    alignSelf: 'center',
    paddingTop: 88,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 48,
  },
  heroTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 36,
    fontWeight: '800',
    color: Theme.colors.onSurface,
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  heroBody: {
    fontFamily: Theme.typography.body,
    fontSize: 16,
    color: Theme.colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 280,
  },
  grid: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  card: {
    flex: 1,
    minHeight: 180,
    borderRadius: Theme.borderRadius.DEFAULT,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(66,72,85,0.2)',
  },
  cardIdle: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
  },
  cardSelected: {
    backgroundColor: Theme.colors.surfaceBright,
    borderColor: 'rgba(186,158,255,0.4)',
  },
  cardSelectedFemale: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
    borderWidth: 2,
    borderColor: 'rgba(186,158,255,0.6)',
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  cardGlow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(186,158,255,0.1)',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(30,38,55,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconCircleActive: {
    transform: [{ scale: 1.05 }],
  },
  iconCircleActiveFemale: {
    transform: [{ scale: 1.1 }],
  },
  cardLabel: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.onSurface,
  },
  dotHint: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.primary,
  },
  dotHintHidden: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 8,
    height: 8,
    opacity: 0,
  },
  checkBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  preferRow: {
    marginTop: 32,
    alignItems: 'center',
  },
  preferText: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    color: 'rgba(186,158,255,0.8)',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  preferTextActive: {
    color: Theme.colors.primary,
    textDecorationLine: 'underline',
  },
  errorText: {
    marginTop: 16,
    color: Theme.colors.error,
    textAlign: 'center',
    fontFamily: Theme.typography.body,
    fontSize: 14,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 24,
    backgroundColor: Theme.colors.surface,
  },
  ctaWrap: {
    maxWidth: 512,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },
  ctaDisabled: {
    opacity: 0.55,
  },
  ctaGradient: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaGradientDisabled: {
    opacity: 0.85,
  },
  ctaText: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.onPrimary,
  },
  stepCaption: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: 'rgba(166,171,187,0.4)',
  },
});
