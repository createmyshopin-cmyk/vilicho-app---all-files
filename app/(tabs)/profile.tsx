import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView, StatusBar, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Theme } from '../../constants/Theme';
import { auth } from '../../lib/firebase';
import { clearPhoneVerificationId } from '../../lib/phone-auth-storage';

export default function ProfileScreen() {
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          if (loggingOut) return;
          setLoggingOut(true);
          try {
            if (auth) {
              await auth.signOut();
            }
            await clearPhoneVerificationId();
            router.replace('/login');
          } catch (e) {
            console.warn('Sign out', e);
            await clearPhoneVerificationId();
            router.replace('/login');
          } finally {
            setLoggingOut(false);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarContainer}>
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGWyTi1MeefUF7Bpzno4MvdCHgrp8KgTwi8U8OkV-XcJdRbTgZiJsHdZWjujpW9TYaP-bgZXjOYhs2CPYSILQPxmhQA3S4vnZ9KNEZYR0bngIrEw9L6IAyYkyzoYJA5-nwu3EYCHZoaQcjaYZYmykSZ8kRMbA1NOrRPdMuuP5NWpz4RffO6R5DYZotzKx05vc7tApKkTnqzL2FMYgsDJcIfdDc98g68RXqOhutFttOdDv3oWjvdojkp3i3pusfV5Wzh5spZzQ-Jpc' }} 
                style={styles.avatarImage} 
              />
            </View>
            <Pressable style={({ pressed }) => [styles.editButton, pressed && styles.pressed]}>
              <MaterialIcons name="edit" size={20} color={Theme.colors.primary} />
            </Pressable>
          </View>
          
          <Text style={styles.userName}>Alex Morgan</Text>
          <Text style={styles.userPhone}>+1 (555) 019-2834</Text>
        </View>

        {/* Stats Row (Bento Style) */}
        <View style={styles.statsRow}>
          {/* Total Calls */}
          <Pressable style={({ pressed }) => [styles.statCard, pressed && styles.pressedCard]}>
            <View style={styles.statIconContainer}>
              <MaterialIcons name="call" size={24} color={Theme.colors.primary} />
            </View>
            <Text style={styles.statValue}>42</Text>
            <Text style={styles.statLabel}>Total Calls</Text>
          </Pressable>

          {/* Total Minutes */}
          <Pressable style={({ pressed }) => [styles.statCard, pressed && styles.pressedCard]}>
            <View style={styles.statIconContainer}>
              <MaterialIcons name="schedule" size={24} color="#c08cf7" />
            </View>
            <Text style={styles.statValue}>158</Text>
            <Text style={styles.statLabel}>Total Minutes</Text>
          </Pressable>
        </View>

        {/* Settings List */}
        <View style={styles.settingsContainer}>
          {/* Notifications */}
          <Pressable style={({ pressed }) => [styles.settingItem, pressed && styles.pressedSetting]}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIconContainer}>
                <MaterialIcons name="notifications" size={20} color={Theme.colors.onSurfaceVariant} />
              </View>
              <Text style={styles.settingText}>Notifications</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={Theme.colors.outlineVariant} />
          </Pressable>

          {/* Privacy */}
          <Pressable style={({ pressed }) => [styles.settingItem, pressed && styles.pressedSetting]}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIconContainer}>
                <MaterialIcons name="lock" size={20} color={Theme.colors.onSurfaceVariant} />
              </View>
              <Text style={styles.settingText}>Privacy</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={Theme.colors.outlineVariant} />
          </Pressable>

          {/* Help & Support */}
          <Pressable style={({ pressed }) => [styles.settingItem, pressed && styles.pressedSetting]}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIconContainer}>
                <MaterialIcons name="help" size={20} color={Theme.colors.onSurfaceVariant} />
              </View>
              <Text style={styles.settingText}>Help & Support</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={Theme.colors.outlineVariant} />
          </Pressable>

          <View style={styles.divider} />

          {/* Log Out */}
          <Pressable
            onPress={handleLogout}
            disabled={loggingOut}
            style={({ pressed }) => [styles.settingItem, pressed && styles.pressedLogout, loggingOut && { opacity: 0.6 }]}
          >
            <View style={styles.settingLeft}>
              <View style={styles.logoutIconContainer}>
                <MaterialIcons name="logout" size={20} color="#fd4e4d" /* tertiary-container */ />
              </View>
              <Text style={styles.logoutText}>{loggingOut ? 'Signing out…' : 'Log Out'}</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
  },
  scrollContent: {
    paddingHorizontal: Theme.spacing.md,
    paddingTop: 60, // accommodate safe area natively via padding or let Expo router handle
    paddingBottom: 140, // accommodate bottom Tab Bar
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: Theme.spacing.xl,
    paddingBottom: Theme.spacing.lg,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: Theme.spacing.lg,
  },
  avatarContainer: {
    width: 128,
    height: 128,
    borderRadius: 64,
    overflow: 'hidden',
    backgroundColor: Theme.colors.surfaceContainerHigh,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
  userName: {
    fontFamily: Theme.typography.headline,
    fontSize: 28,
    fontWeight: '900',
    color: Theme.colors.onSurface,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  userPhone: {
    fontFamily: Theme.typography.body,
    fontSize: 18,
    fontWeight: '500',
    color: Theme.colors.onSurfaceVariant,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: Theme.borderRadius.DEFAULT,
    padding: Theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  pressedCard: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Theme.colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Theme.spacing.md,
  },
  statValue: {
    fontFamily: Theme.typography.headline,
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  settingsContainer: {
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: Theme.borderRadius.DEFAULT,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  pressedSetting: {
    backgroundColor: Theme.colors.surfaceBright,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingText: {
    fontFamily: Theme.typography.body,
    fontSize: 17,
    fontWeight: '500',
    color: Theme.colors.onSurface,
  },
  divider: {
    height: 16,
    backgroundColor: Theme.colors.surfaceContainerLow,
  },
  logoutIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  logoutText: {
    fontFamily: Theme.typography.body,
    fontSize: 17,
    fontWeight: '600',
    color: '#fd4e4d', // tertiary-container color
  },
  pressedLogout: {
    backgroundColor: 'rgba(253, 78, 77, 0.1)',
  },
});
