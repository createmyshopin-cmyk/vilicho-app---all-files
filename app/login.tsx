import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Theme } from '../constants/Theme';
import { auth } from '../lib/firebase';
import { getFirebaseAuthMessage, isFirebaseNetworkError, isSmsRateLimited } from '../lib/auth-errors';
import { setPhoneVerificationId } from '../lib/phone-auth-storage';
import { withFirebaseNetworkRetry } from '../lib/with-firebase-network-retry';

const SMS_RETRY_COOLDOWN_SEC = 90;

export default function LoginScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [cooldownSec, setCooldownSec] = useState(0);
  const [networkRetryHint, setNetworkRetryHint] = useState(false);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const t = setInterval(() => {
      setCooldownSec((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [cooldownSec]);

  const handleSendOTP = async () => {
    setErrorMsg('');
    setNetworkRetryHint(false);
    if (phoneNumber.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (cooldownSec > 0) return;

    setIsLoading(true);

    try {
      const confirmation = await withFirebaseNetworkRetry(() =>
        auth.signInWithPhoneNumber('+91' + phoneNumber)
      );

      await setPhoneVerificationId(confirmation.verificationId);

      setIsLoading(false);
      setNetworkRetryHint(false);
      router.push({
        pathname: '/otp',
        params: { phone: '+91' + phoneNumber },
      });
    } catch (error: unknown) {
      setIsLoading(false);
      setNetworkRetryHint(isFirebaseNetworkError(error));
      setErrorMsg(getFirebaseAuthMessage(error));
      if (isSmsRateLimited(error)) {
        setCooldownSec(SMS_RETRY_COOLDOWN_SEC);
      }
      if (__DEV__ && !isSmsRateLimited(error) && !isFirebaseNetworkError(error)) {
        console.error('SMS Error:', error);
      }
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          
          {/* Background Ambient Glow */}
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
             <View style={styles.glowTopLeft} />
             <View style={styles.glowBottomRight} />
          </View>

          {/* Main Content */}
          <View style={styles.content}>
            
            {/* App Logo & Branding */}
            <View style={styles.brandingContainer}>
              <View style={styles.logoBox}>
                <LinearGradient
                  colors={['rgba(186,158,255,0.2)', 'transparent']}
                  style={StyleSheet.absoluteFillObject}
                />
                <MaterialIcons name="graphic-eq" size={40} color={Theme.colors.primary} />
              </View>
              <Text style={styles.title}>Welcome back.</Text>
              <Text style={styles.subtitle}>Enter your phone number to continue.</Text>
            </View>

            {/* Interactive Area: Phone Input */}
            <View style={styles.inputCard}>
              <View style={styles.inputCardBackground} />
              
              <View style={styles.inputWrapper}>
                <View style={[
                  styles.inputBox, 
                  isFocused && styles.inputBoxFocused
                ]}>
                  {/* Country Code Dropdown */}
                  <Pressable style={styles.countryCodeContainer}>
                    <Text style={styles.flagIcon}>🇮🇳</Text>
                    <Text style={styles.countryCodeText}>+91</Text>
                    <MaterialIcons name="expand-more" size={16} color={Theme.colors.onSurfaceVariant} />
                  </Pressable>

                  {/* Number Input */}
                  <TextInput
                    style={styles.textInput}
                    value={phoneNumber}
                    onChangeText={(text) => {
                      setPhoneNumber(text.replace(/[^0-9]/g, ''));
                      setErrorMsg('');
                      setNetworkRetryHint(false);
                    }}
                    placeholder="Phone Number"
                    maxLength={10}
                    placeholderTextColor="rgba(166, 171, 187, 0.5)" // on-surface-variant/50
                    keyboardType="phone-pad"
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    selectionColor={Theme.colors.primary}
                  />
                </View>

                {errorMsg ? (
                  <View style={styles.errorBlock}>
                    <Text style={styles.errorText}>{errorMsg}</Text>
                    {networkRetryHint ? (
                      <Pressable
                        onPress={handleSendOTP}
                        disabled={isLoading || cooldownSec > 0}
                        style={({ pressed }) => [styles.retryRow, pressed && { opacity: 0.8 }]}
                      >
                        <MaterialIcons name="refresh" size={18} color={Theme.colors.primary} />
                        <Text style={styles.retryLink}>Retry</Text>
                      </Pressable>
                    ) : null}
                  </View>
                ) : null}

                {/* Primary Action Button */}
                <Pressable 
                  onPress={handleSendOTP}
                  disabled={isLoading || cooldownSec > 0}
                  style={({ pressed }) => [
                    styles.primaryButton,
                    (pressed || isLoading || cooldownSec > 0) && styles.primaryButtonPressed,
                    (isLoading || cooldownSec > 0) && { opacity: cooldownSec > 0 ? 0.65 : 0.8 },
                  ]}
                >
                  <LinearGradient
                    colors={[Theme.colors.primary, Theme.colors.primaryDim]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.primaryButtonGradient}
                  >
                    {isLoading ? (
                      <ActivityIndicator color={Theme.colors.surfaceContainerLowest} />
                    ) : cooldownSec > 0 ? (
                      <View style={styles.primaryButtonInner}>
                        <MaterialIcons name="timer" size={20} color={Theme.colors.surfaceContainerLowest} />
                        <Text style={styles.primaryButtonText}>Try again in {cooldownSec}s</Text>
                      </View>
                    ) : (
                      <View style={styles.primaryButtonInner}>
                        <Text style={styles.primaryButtonText}>Send OTP</Text>
                        <MaterialIcons name="arrow-forward" size={20} color={Theme.colors.surfaceContainerLowest} />
                      </View>
                    )}
                  </LinearGradient>
                </Pressable>

              </View>
            </View>

            {/* Muted Footer Text */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                By continuing, you agree to our{' '}
                <Text style={styles.linkText}>Terms</Text>
                {' & '}
                <Text style={styles.linkText}>Privacy Policy</Text>.
              </Text>
            </View>

          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
  },
  inner: {
    flex: 1,
  },
  glowTopLeft: {
    position: 'absolute',
    top: '-20%',
    left: '-10%',
    width: 600,
    height: 600,
    borderRadius: 300,
    backgroundColor: 'rgba(186,158,255,0.05)', // primary/5
    // React Native doesn't support blur filters on views easily without BlurView overlay,
    // so we rely on low opacity soft color to approximate the ambient glow.
  },
  glowBottomRight: {
    position: 'absolute',
    bottom: '-10%',
    right: '-10%',
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: 'rgba(94,44,145,0.1)', // secondary-container/10
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  brandingContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoBox: {
    width: 80,
    height: 80,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 10,
  },
  title: {
    fontFamily: Theme.typography.headline,
    fontSize: 32,
    fontWeight: '800',
    color: Theme.colors.onSurface,
    letterSpacing: -0.5,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: Theme.typography.body,
    fontSize: 16,
    color: Theme.colors.onSurfaceVariant,
    textAlign: 'center',
  },
  inputCard: {
    position: 'relative',
    padding: 24,
    borderRadius: 24,
    backgroundColor: Theme.colors.surfaceContainerLow,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 8,
    marginBottom: 32,
  },
  inputCardBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 24,
  },
  inputWrapper: {
    position: 'relative',
    zIndex: 10,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 64,
    backgroundColor: Theme.colors.surfaceContainerLowest,
    borderRadius: Theme.borderRadius.DEFAULT,
    borderWidth: 1,
    borderColor: 'rgba(66, 72, 85, 0.15)', // outline-variant/15
    overflow: 'hidden',
    marginBottom: 16,
  },
  inputBoxFocused: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
    borderColor: 'rgba(186,158,255,0.3)', // primary/30
  },
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    paddingHorizontal: 16,
    borderRightWidth: 1,
    borderRightColor: 'rgba(66, 72, 85, 0.2)',
  },
  flagIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  countryCodeText: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.onSurface,
    marginRight: 4,
  },
  textInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 16,
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.onSurface,
  },
  errorBlock: {
    marginBottom: 12,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 14,
    marginLeft: 4,
    fontFamily: Theme.typography.body,
  },
  retryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    marginLeft: 4,
    alignSelf: 'flex-start',
  },
  retryLink: {
    color: Theme.colors.primary,
    fontSize: 15,
    fontWeight: '600',
    fontFamily: Theme.typography.body,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 8,
    marginTop: 8,
  },
  primaryButtonPressed: {
    transform: [{ scale: 0.98 }],
  },
  primaryButtonGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    flex: 1,
  },
  primaryButtonText: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.surfaceContainerLowest,
  },
  footer: {
    marginTop: 'auto',
    paddingHorizontal: 16,
  },
  footerText: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.onSurfaceVariant,
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 20,
  },
  linkText: {
    color: Theme.colors.primary,
    textDecorationLine: 'underline',
  },
});
