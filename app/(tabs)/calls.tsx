import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView, StatusBar, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Theme } from '../../constants/Theme';

// Mock Data
const FILTER_TABS = ['All', 'Voice', 'Video'];

const CALL_HISTORY = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    type: 'video',
    info: '15 min · Today',
    cost: '- 150 🪙',
    isMissed: false,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcv3KH-lKy1oWaX4_2mmS7P_y7u4v7PEWkultSI9xS4033jJzwgcEvgMTFhTnbMdtFk_5miGxLQYHKVHXwDzHcbS_S2W7ooJieka6ET6sNMajZrngZ5e2x0g4KMgpLokOtIhAWCzp-CZ1ci04I2Oaez_YlDCiwb95M_ebtbQ2038-vAaupySQUV4MLjzRmGJrkajV_FuQNXAFvgWE_Yx1wS4ZDvhm5zRgUvOcm9lUFnngrg67RIIiRiNS0oSC5cglSpLN4VfRiAzk'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    type: 'voice',
    info: '45 min · Yesterday',
    cost: '- 450 🪙',
    isMissed: false,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1BUIj1hfx69l7NFNJSdj6VqGxw2rTq0-QdWhlJQzbZZ6UhR_phZKl0OUx8RRQQVXl1mm1ymj1YhltWFkQRR8o01Kh-OTy5gM54J8Xv3YiOzAyOBlfuh1a2XbyrjSm_5tPHI40JQnpXDD8rFPP_Gy-VmLku_KszYyDLsRb9aMli0rO1TVohebpTp5r8IX6zVIUX2mol0tA5rg6PtPELbg-JUswLmmIDvT8i_qjy1TZBi6hS_gJr6zR9Ds5H8qPJ-9a0dbr3XlNwPM'
  },
  {
    id: '3',
    name: 'Elena Rostova',
    type: 'video',
    info: '8 min · Tue',
    cost: '- 80 🪙',
    isMissed: false,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAqvLr-7ZqdXJJQ4sTy5MV95rty-f5EqI-Z-B11Q6uMVoJRK56sxBI63-49Sqm6RyUV5CrUUSbAiZx7OCEt_0c0W5F17lvo6CoLZ3Gk6iwDmRKzEVbUUfu0QsFDCQklMR_4kqtXsWCiBhLtvr2aPFs4W0j6-og0pj8hln1ePKel7ylnGjZWLDuVky15hHF0OjhvrFNZ2TDQYnvLQIW_CTUJsIjAGoJiGoRsKe6sIymmGbAANV12qWBsqMEGp8U9VWj9cpf2dBCFLc'
  },
  {
    id: '4',
    name: 'Unknown Caller',
    type: 'missed',
    info: 'Missed · Mon',
    cost: '0 🪙',
    isMissed: true,
    avatar: null
  }
];

export default function CallsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('All');

  // Filter logic based on the mock tabs
  const getFilteredLogs = () => {
    if (activeTab === 'Voice') return CALL_HISTORY.filter(c => c.type === 'voice' || c.type === 'missed'); // Assuming missed are voice for mock purposes
    if (activeTab === 'Video') return CALL_HISTORY.filter(c => c.type === 'video');
    return CALL_HISTORY;
  };

  const filteredLogs = getFilteredLogs();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* TopAppBar */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3_HptCX-IyP94wAwf0HyrOc22rdfR16CDlVnF7toQevj26VE0I5nmKhMKDGOucbICjyg9aqws6CFip4uxX3tR9O6E0O2FAtPgvfEb2q85nlVTECj8xpeB5su4m6hC0hyCT-5moBXjOpZMGWyLHXuFeb0RXjjXGMtLI2CHYPFsckhzemIGlOVIdSTW_6VWKgraKz5076RGLcCjq4p7YVuH-UYMX40rkNrfevFGtU4pfdcgqoNn-WbB8AuRd6U1Oe4dJTLp-6nAtbU' }} 
              style={styles.avatarImage} 
            />
          </View>
          <Text style={styles.greeting}>Good evening, Alex</Text>
        </View>

        <Pressable
          onPress={() => router.push('/(tabs)/wallet')}
          style={({ pressed }) => [styles.coinBadge, pressed && styles.pressed]}
        >
          <Text style={styles.coinBadgeText}>2,450 Coins</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Page Title */}
        <View style={styles.pageTitleContainer}>
          <Text style={styles.pageTitle}>History</Text>
        </View>

        {/* Filter Tabs */}
        <View style={styles.tabsWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContainer}>
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <Pressable
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={({ pressed }) => [
                    styles.tabButton,
                    isActive ? styles.tabActive : styles.tabInactive,
                    pressed && !isActive && { opacity: 0.8 },
                  ]}
                >
                  <Text style={[styles.tabText, isActive ? styles.tabTextActive : styles.tabTextInactive]}>
                    {tab}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Call List */}
        <View style={styles.listContainer}>
          {filteredLogs.map((log) => (
            <Pressable key={log.id} style={({ pressed }) => [styles.callRow, pressed && styles.pressedRow]}>
              <View style={styles.callRowLeft}>
                
                {/* Avatar */}
                {log.avatar ? (
                  <Image source={{ uri: log.avatar }} style={styles.callAvatar} />
                ) : (
                  <View style={[styles.callAvatar, styles.placeholderAvatar]}>
                    <MaterialIcons name="person" size={24} color={Theme.colors.primary} />
                  </View>
                )}

                {/* Details */}
                <View style={styles.callDetails}>
                  <Text style={styles.callName}>{log.name}</Text>
                  
                  <View style={styles.callInfoRow}>
                    <MaterialIcons 
                      name={log.type === 'video' ? 'videocam' : log.type === 'missed' ? 'call-missed' : 'call'} 
                      size={16} 
                      color={log.isMissed ? Theme.colors.error : Theme.colors.onSurfaceVariant} 
                    />
                    <Text style={[styles.callInfoText, log.isMissed && { color: Theme.colors.error }]}>
                      {log.info}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Cost & Action Box */}
              <View style={styles.callRowRight}>
                <Text style={[styles.callCost, log.isMissed && { color: Theme.colors.onSurfaceVariant }]}>
                  {log.cost}
                </Text>
                
                {/* Re-dial Button */}
                <Pressable style={({ pressed }) => [styles.actionButton, pressed && { transform: [{ scale: 0.95 }] }]}>
                  <MaterialIcons name="call" size={20} color={Theme.colors.primary} />
                </Pressable>
              </View>

            </Pressable>
          ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingTop: 60, // Safe Area
    paddingBottom: Theme.spacing.sm,
    backgroundColor: Theme.colors.surface, // bg-slate-950 equivalent
    zIndex: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: Theme.colors.surfaceContainerHigh,
    marginRight: 12,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  greeting: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: '900', // font-black tracking-tight
    color: '#a78bfa', // violet-400
    letterSpacing: -0.5,
  },
  coinBadge: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Theme.borderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
  },
  coinBadgeText: {
    fontFamily: Theme.typography.headline,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#a78bfa', // violet-400
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  scrollContent: {
    paddingTop: Theme.spacing.lg,
    paddingBottom: 140, // TAB BAR PADDING
  },
  pageTitleContainer: {
    marginBottom: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.md,
  },
  pageTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 30, // text-3xl
    fontWeight: '800', // font-extrabold tracking-tight
    color: Theme.colors.onSurface,
    letterSpacing: -1,
  },
  tabsWrapper: {
    marginBottom: Theme.spacing.xl,
  },
  tabsContainer: {
    paddingHorizontal: Theme.spacing.md,
    gap: 12,
  },
  tabButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: Theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Theme.colors.surfaceBright,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 4,
  },
  tabInactive: {
    backgroundColor: Theme.colors.surfaceContainerLow,
  },
  tabText: {
    fontFamily: Theme.typography.label,
    fontSize: 14,
    fontWeight: '500',
  },
  tabTextActive: {
    color: Theme.colors.onSurface,
  },
  tabTextInactive: {
    color: Theme.colors.onSurfaceVariant,
  },
  listContainer: {
    paddingHorizontal: Theme.spacing.md,
    gap: 16,
  },
  callRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: Theme.borderRadius.DEFAULT,
  },
  pressedRow: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
  },
  callRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  callAvatar: {
    width: 56, // w-14
    height: 56, // h-14
    borderRadius: 28,
  },
  placeholderAvatar: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
    justifyContent: 'center',
    alignItems: 'center',
  },
  callDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  callName: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.onSurface,
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  callInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  callInfoText: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.onSurfaceVariant,
  },
  callRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingLeft: 8,
  },
  callCost: {
    fontFamily: Theme.typography.headline,
    fontSize: 14,
    fontWeight: 'bold',
    color: Theme.colors.error,
    letterSpacing: 0.5,
  },
  actionButton: {
    width: 48, // w-12
    height: 48, // h-12
    borderRadius: 24,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
