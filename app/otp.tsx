import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { Theme } from '../constants/Theme';
import { getFirebaseAuthMessage } from '../lib/auth-errors';
import { clearPhoneVerificationId, getPhoneVerificationId } from '../lib/phone-auth-storage';
import { auth, db } from '../lib/firebase';
import authModule from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const { width } = Dimensions.get('window');

export default function OtpVerificationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ phone?: string; verificationId?: string | string[] }>();
  const displayPhone = (Array.isArray(params.phone) ? params.phone[0] : params.phone) || '+91 0000000000';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [storedVerificationId, setStoredVerificationId] = useState<string | null>(null);

  useEffect(() => {
    getPhoneVerificationId().then(setStoredVerificationId);
  }, []);

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto focus next
    if (text !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // If backspace pressed on empty input, focus previous
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const isOtpComplete = otp.every((digit) => digit !== '');

  const resolveVerificationId = useCallback((): string | null => {
    const raw = params.verificationId;
    const fromParam = Array.isArray(raw) ? raw[0] : raw;
    if (typeof fromParam === 'string' && fromParam.length > 0) return fromParam;
    return storedVerificationId;
  }, [params.verificationId, storedVerificationId]);

  const handleVerify = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');

    try {
      const otpCode = otp.join('');
      let verificationId = resolveVerificationId();
      if (!verificationId) {
        verificationId = await getPhoneVerificationId();
      }
      if (!verificationId) {
        throw new Error('Missing verification session. Go back and tap Send OTP again.');
      }

      const credential = authModule.PhoneAuthProvider.credential(verificationId, otpCode);
      const userCredential = await auth.signInWithCredential(credential);

      await clearPhoneVerificationId();

      if (userCredential.user) {
        try {
          await db.collection('users').doc(userCredential.user.uid).set(
            {
              phone: userCredential.user.phoneNumber,
              updatedAt: firestore.FieldValue.serverTimestamp(),
              createdVia: 'mobile',
            },
            { merge: true }
          );
        } catch (fsErr) {
          console.warn('Firestore user profile:', fsErr);
        }
      }

      setIsLoading(false);
      router.replace('/language');
    } catch (error: unknown) {
      setIsLoading(false);
      setErrorMsg(getFirebaseAuthMessage(error));
    }
  }, [otp, resolveVerificationId, router]);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Ambient background glows */}
      <View style={[styles.ambientGlowPrimary, { top: '-10%', left: '-10%' }]} />
      <View style={[styles.ambientGlowSecondary, { bottom: '-10%', right: '-10%' }]} />

      {/* Top App Bar */}
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          onPress={() => router.back()}
        >
          <MaterialIcons name="arrow-back" size={24} color={Theme.colors.onSurface} />
        </Pressable>
        {/* Spacer for balance */}
        <View style={styles.spacer} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.mainContent}
      >
        <View style={styles.contentWrapper}>

          {/* Header Section */}
          <View style={styles.titleSection}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="dialpad" size={32} color={Theme.colors.primary} />
            </View>
            <Text style={styles.title}>Verify your number</Text>
            <Text style={styles.subtitle}>
              Enter the 6-digit code sent to{'\n'}
              <Text style={styles.subtitleBold}>{displayPhone}</Text>
            </Text>
          </View>

          {/* OTP Input Section */}
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <View key={index} style={styles.otpInputWrapper}>
                <TextInput
                  ref={(ref) => { inputRefs.current[index] = ref; }}
                  style={[
                    styles.otpInput,
                    digit !== '' && styles.otpInputFilled
                  ]}
                  value={digit}
                  onChangeText={(text) => handleOtpChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  selectionColor={Theme.colors.primary}
                />
              </View>
            ))}
          </View>

          {/* Footer / Action Section */}
          <View style={styles.footerSection}>
            <Pressable style={styles.resendButton} disabled={true}>
              <MaterialIcons name="timer" size={18} color={Theme.colors.onSurfaceVariant} />
              <Text style={styles.resendText}>Resend in 00:45</Text>
            </Pressable>

            {errorMsg ? (
              <Text style={{ color: '#ff4444', marginBottom: 12 }}>{errorMsg}</Text>
            ) : null}

            {isOtpComplete ? (
              <Pressable
                onPress={handleVerify}
                disabled={isLoading}
                style={({ pressed }) => [styles.verifyButtonWrapper, (pressed || isLoading) && styles.pressed]}
              >
                <LinearGradient
                  colors={[Theme.colors.primary, Theme.colors.primaryDim]}
                  style={styles.verifyButtonActive}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {isLoading ? (
                    <ActivityIndicator color={Theme.colors.surfaceContainerLowest} />
                  ) : (
                    <Text style={styles.verifyButtonTextActive}>Verify</Text>
                  )}
                </LinearGradient>
              </Pressable>
            ) : (
              <View style={styles.verifyButtonDisabled}>
                <Text style={styles.verifyButtonTextDisabled}>Verify</Text>
              </View>
            )}
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
  },
  ambientGlowPrimary: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    backgroundColor: 'rgba(186, 158, 255, 0.05)', // primary/5
    transform: [{ scale: 1.5 }],
  },
  ambientGlowSecondary: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(94, 44, 145, 0.05)', // secondary-container/5
    transform: [{ scale: 1.5 }],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.xl,
    paddingTop: Theme.spacing.lg,
    zIndex: 10,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Theme.colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
  spacer: {
    width: 48,
    height: 48,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: Theme.spacing.xl,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
    paddingBottom: 40,
  },
  titleSection: {
    marginBottom: 40,
    alignItems: Platform.OS === 'web' ? 'center' : 'flex-start',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: Theme.colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  title: {
    fontFamily: Theme.typography.headline,
    fontSize: 40,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    marginBottom: 12,
    letterSpacing: -1,
    textAlign: Platform.OS === 'web' ? 'center' : 'left',
  },
  subtitle: {
    fontFamily: Theme.typography.body,
    fontSize: 16,
    color: Theme.colors.onSurfaceVariant,
    lineHeight: 24,
    textAlign: Platform.OS === 'web' ? 'center' : 'left',
  },
  subtitleBold: {
    color: Theme.colors.onSurface,
    fontWeight: '500',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 40,
  },
  otpInputWrapper: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 60,
  },
  otpInput: {
    flex: 1,
    backgroundColor: Theme.colors.surfaceContainerLowest,
    borderRadius: 16,
    color: Theme.colors.onSurface,
    fontFamily: Theme.typography.headline,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  otpInputFilled: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
    borderColor: 'rgba(186, 158, 255, 0.5)',
    borderWidth: 1,
  },
  footerSection: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Theme.colors.surfaceContainerLow,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    marginBottom: 24,
    opacity: 0.7,
  },
  resendText: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.onSurfaceVariant,
  },
  verifyButtonDisabled: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(66, 72, 85, 0.15)',
  },
  verifyButtonTextDisabled: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: 'rgba(186, 158, 255, 0.5)', // primary/50
  },
  verifyButtonWrapper: {
    width: '100%',
    shadowColor: 'rgba(186, 158, 255, 0.2)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
  },
  verifyButtonActive: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonTextActive: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.surfaceContainerLowest,
  },
});
