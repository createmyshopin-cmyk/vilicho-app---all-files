import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView } from 'react-native';
import { Stack } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../constants/Theme';

export default function PostCallSummaryScreen() {
  const [rating, setRating] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false, presentation: 'modal' }} />
      
      {/* Background Gradient */}
      <View style={StyleSheet.absoluteFillObject}>
        <LinearGradient
          colors={[Theme.colors.surface, Theme.colors.surfaceContainerLow]}
          style={StyleSheet.absoluteFillObject}
        />
      </View>

      <View style={styles.sheetContainer}>
        {/* Grabber indicator */}
        <View style={styles.grabber} />

        <View style={styles.content}>
          
          {/* Success Icon */}
          <View style={styles.iconWrapper}>
            <View style={styles.iconCircleOuter} />
            <View style={styles.iconCircleInner} />
            <View style={styles.iconContainer}>
              <MaterialIcons name="check-circle" size={48} color={Theme.colors.primary} />
            </View>
          </View>

          {/* Titles */}
          <Text style={styles.title}>Call Ended</Text>
          <Text style={styles.subtitle}>Your session with Alex has concluded.</Text>

          {/* Stats Box */}
          <View style={styles.statsBox}>
            <View style={styles.statItem}>
              <MaterialIcons name="schedule" size={24} color={Theme.colors.primaryDim} />
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statValue}>15m 30s</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <MaterialIcons name="toll" size={24} color={Theme.colors.primaryDim} />
              <Text style={styles.statLabel}>Coins Spent</Text>
              <Text style={styles.statValue}>155 🪙</Text>
            </View>
          </View>

          {/* Rating Section */}
          <View style={styles.ratingSection}>
            <Text style={styles.ratingTitle}>How was your experience?</Text>
            <View style={styles.starsContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Pressable key={star} onPress={() => setRating(star)}>
                  <MaterialIcons 
                    name={star <= rating ? "star" : "star-border"} 
                    size={40} 
                    color={star <= rating ? Theme.colors.primary : Theme.colors.surfaceContainerHighest} 
                  />
                </Pressable>
              ))}
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actionsContainer}>
            <Pressable style={({ pressed }) => [styles.submitButtonWrapper, pressed && styles.pressed]}>
              <LinearGradient
                colors={[Theme.colors.primary, Theme.colors.primaryDim]}
                style={styles.submitButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.submitButtonText}>Submit Review</Text>
              </LinearGradient>
            </Pressable>
            
            <Pressable style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}>
              <Text style={styles.backButtonText}>Back to Home</Text>
            </Pressable>
          </View>

        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: Theme.colors.surface,
  },
  sheetContainer: {
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    paddingTop: Theme.spacing.lg,
    paddingBottom: 40,
    paddingHorizontal: Theme.spacing.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(66, 72, 85, 0.1)', // outline-variant with low opacity
  },
  grabber: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    marginBottom: Theme.spacing.lg,
    position: 'absolute',
    top: 12,
  },
  content: {
    width: '100%',
    alignItems: 'center',
    marginTop: Theme.spacing.lg,
  },
  iconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 96,
    height: 96,
    marginBottom: Theme.spacing.lg,
  },
  iconCircleOuter: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: 'rgba(186, 158, 255, 0.1)', // primary/10
  },
  iconCircleInner: {
    position: 'absolute',
    width: 106,
    height: 106,
    borderRadius: 53,
    borderWidth: 2,
    borderColor: 'rgba(186, 158, 255, 0.2)', // primary/20
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(186, 158, 255, 0.15)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontFamily: Theme.typography.headline,
    fontSize: 32,
    fontWeight: '900',
    color: Theme.colors.onSurface,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: Theme.typography.body,
    fontSize: 16,
    color: Theme.colors.onSurfaceVariant,
    marginBottom: Theme.spacing.xl,
    textAlign: 'center',
  },
  statsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: Theme.colors.surfaceContainerHigh,
    borderRadius: Theme.borderRadius.DEFAULT,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(66, 72, 85, 0.1)',
  },
  statItem: {
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 48,
    backgroundColor: Theme.colors.surfaceContainerHighest,
  },
  statLabel: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.onSurfaceVariant,
    marginTop: 4,
    marginBottom: 4,
  },
  statValue: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
  },
  ratingSection: {
    width: '100%',
    alignItems: 'center',
    marginTop: Theme.spacing.xl,
    marginBottom: Theme.spacing.xl,
  },
  ratingTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    marginBottom: 16,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  actionsContainer: {
    width: '100%',
    gap: 12,
  },
  submitButtonWrapper: {
    width: '100%',
    shadowColor: 'rgba(186, 158, 255, 0.2)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
  },
  submitButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.surfaceContainerLowest,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  backButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  backButtonPressed: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
  },
  backButtonText: {
    fontFamily: Theme.typography.headline,
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.primary,
  },
});
