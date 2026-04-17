import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView, StatusBar } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../constants/Theme';

export default function WalletScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* TopAppBar */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Pressable style={({ pressed }) => [styles.avatarContainer, pressed && styles.pressed]}>
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjLS66ji5WgYvRlPvsqvqL_omMenR-L0mWOYd_vFa3T8IK96sEaoVrFcKVFMGqz8KfiFUGMWuKKS8tjVifiVfI_VdrqYaJIK3D4GtzJOTe4-0YFQp7jHkvA7zRkRRNX1-Tuqqy724r9F5N9Q-bE7Ekno9wTSvVuxjLsk7vcooR6AF90hn6XZLaVIrwT3ZV9jgYr2qb3QIIG4uH7PkF7Wne1ub_NUZ44cuzUZ6uuAsorrbymfHgrfEvl3fsjJdKMKGzA3n9Hoxi8bo' }} 
              style={styles.avatar} 
            />
          </Pressable>
          <Text style={styles.greeting}>Good evening, Alex</Text>
        </View>

        <Pressable style={({ pressed }) => [styles.tinyBalanceBadge, pressed && styles.pressed]}>
          <MaterialIcons name="generating-tokens" size={18} color={Theme.colors.primary} />
          <Text style={styles.tinyBalanceText}>2,450 Coins</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Balance Header */}
        <View style={styles.balanceSection}>
          <Text style={styles.balanceLabel}>CURRENT BALANCE</Text>
          <View style={styles.balanceRow}>
            <MaterialIcons name="toll" size={48} color={Theme.colors.primary} />
            {/* The HTML uses a gradient text glow. In React Native we can approximate with TextShadow */}
            <Text style={styles.balanceValue}>2,450</Text>
          </View>
        </View>

        {/* Add Coins (Store) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Coins</Text>
          
          {/* Best Value Card */}
          <Pressable style={({ pressed }) => [styles.bestValueCard, pressed && styles.pressedCard]}>
            <View style={styles.bestValueContent}>
              <View style={styles.iconCircle}>
                <MaterialIcons name="diamond" size={32} color={Theme.colors.primary} />
              </View>
              <View style={styles.packageDetails}>
                <View style={styles.packageRow}>
                  <Text style={styles.packageCoins}>10,000</Text>
                  <View style={styles.bonusBadge}>
                    <Text style={styles.bonusBadgeText}>+ 2,500 BONUS</Text>
                  </View>
                </View>
                <Text style={styles.packageDesc}>The High Roller Package</Text>
              </View>
            </View>
            <LinearGradient
              colors={[Theme.colors.primary, Theme.colors.primaryDim]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.purchaseButton}
            >
              <Text style={styles.purchaseButtonText}>$49.99</Text>
            </LinearGradient>
          </Pressable>

          {/* Standard Packages Grid */}
          <View style={styles.packagesGrid}>
            <Pressable style={({ pressed }) => [styles.standardPackage, pressed && styles.pressedCard]}>
              <MaterialIcons name="layers" size={36} color="#c08cf7" /* secondary */ />
              <View style={styles.standardPackageInfo}>
                <Text style={styles.standardPackageCoins}>5,000 Coins</Text>
                <Text style={styles.standardPackageBonus}>+ 500 Bonus</Text>
              </View>
              <View style={styles.priceBadge}>
                <Text style={styles.priceBadgeText}>$24.99</Text>
              </View>
            </Pressable>

            <Pressable style={({ pressed }) => [styles.standardPackage, pressed && styles.pressedCard]}>
              <MaterialIcons name="monetization-on" size={36} color="#bb87f1" /* secondary-dim */ />
              <View style={styles.standardPackageInfo}>
                <Text style={styles.standardPackageCoins}>1,000 Coins</Text>
                <Text style={styles.standardPackageBonus}>Starter Pack</Text>
              </View>
              <View style={styles.priceBadge}>
                <Text style={styles.priceBadgeText}>$4.99</Text>
              </View>
            </Pressable>
          </View>
        </View>

        {/* Transaction History */}
        <View style={styles.section}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>History</Text>
            <Pressable>
              <Text style={styles.viewAllText}>View All</Text>
            </Pressable>
          </View>

          <View style={styles.transactionsList}>
            {/* Transaction Item 1 */}
            <View style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <View style={[styles.transactionIconContainer]}>
                  <MaterialIcons name="add" size={24} color={Theme.colors.primary} />
                </View>
                <View>
                  <Text style={styles.transactionTitle}>Purchased Coins</Text>
                  <Text style={styles.transactionDate}>Today, 4:20 PM</Text>
                </View>
              </View>
              <Text style={styles.transactionAmountPositive}>+ 5,500</Text>
            </View>

            {/* Transaction Item 2 */}
            <View style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <View style={[styles.transactionIconContainer]}>
                  <MaterialIcons name="remove" size={24} color="#ff716a" /* tertiary-dim */ />
                </View>
                <View>
                  <Text style={styles.transactionTitle}>Call with Sarah</Text>
                  <Text style={styles.transactionDate}>Yesterday, 8:45 PM</Text>
                </View>
              </View>
              <Text style={styles.transactionAmountNegative}>- 450</Text>
            </View>

            {/* Transaction Item 3 */}
            <View style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <View style={[styles.transactionIconContainer]}>
                  <MaterialIcons name="remove" size={24} color="#ff716a" /* tertiary-dim */ />
                </View>
                <View>
                  <Text style={styles.transactionTitle}>Gift Sent</Text>
                  <Text style={styles.transactionDate}>Oct 12, 10:15 AM</Text>
                </View>
              </View>
              <Text style={styles.transactionAmountNegative}>- 1,000</Text>
            </View>
          </View>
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
    paddingTop: 60, // approximate safe area
    paddingBottom: Theme.spacing.sm,
    backgroundColor: 'rgba(8, 14, 26, 0.95)',
    zIndex: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: Theme.borderRadius.full,
    overflow: 'hidden',
    backgroundColor: Theme.colors.surfaceContainerHigh,
    marginRight: 12,
  },
  pressed: {
    opacity: 0.8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  greeting: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a78bfa', // violet-400
  },
  tinyBalanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surfaceContainerHigh,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Theme.borderRadius.full,
  },
  tinyBalanceText: {
    fontFamily: Theme.typography.headline,
    fontWeight: 'bold',
    color: '#a78bfa', // violet-400
    marginLeft: 6,
    fontSize: 14,
  },
  scrollContent: {
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.md,
    paddingBottom: 140, // accommodate bottom tab bar
  },
  balanceSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Theme.spacing.xl,
  },
  balanceLabel: {
    fontFamily: Theme.typography.label,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: Theme.colors.onSurfaceVariant,
    marginBottom: 8,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceValue: {
    fontFamily: Theme.typography.headline,
    fontWeight: '900',
    fontSize: 56,
    color: Theme.colors.primary,
    marginLeft: 12,
    textShadowColor: 'rgba(186, 158, 255, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  sectionTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    marginBottom: Theme.spacing.md,
  },
  pressedCard: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  bestValueCard: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
    borderRadius: Theme.borderRadius.DEFAULT,
    padding: Theme.spacing.lg,
    flexDirection: 'column',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: Theme.spacing.md,
  },
  bestValueContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Theme.colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Theme.spacing.md,
  },
  packageDetails: {
    flex: 1,
  },
  packageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  packageCoins: {
    fontFamily: Theme.typography.headline,
    fontSize: 24,
    fontWeight: '900',
    color: Theme.colors.onSurface,
    marginRight: 10,
  },
  bonusBadge: {
    backgroundColor: '#fd4e4d', // tertiary-container
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.full,
  },
  bonusBadgeText: {
    fontFamily: Theme.typography.label,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1f0001', // on-tertiary-container mapped from HTML or hardcoded dark
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  packageDesc: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.onSurfaceVariant,
  },
  purchaseButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: Theme.borderRadius.full,
    alignItems: 'center',
  },
  purchaseButtonText: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.surfaceContainerLowest,
  },
  packagesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  standardPackage: {
    width: '48%',
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: Theme.borderRadius.DEFAULT,
    padding: Theme.spacing.lg,
    alignItems: 'center',
  },
  standardPackageInfo: {
    alignItems: 'center',
    marginVertical: Theme.spacing.sm,
  },
  standardPackageCoins: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
  },
  standardPackageBonus: {
    fontFamily: Theme.typography.body,
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
    marginTop: 4,
  },
  priceBadge: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: Theme.borderRadius.full,
    marginTop: 8,
  },
  priceBadgeText: {
    fontFamily: Theme.typography.headline,
    fontSize: 14,
    fontWeight: 'bold',
    color: Theme.colors.primary,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  viewAllText: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.primary,
  },
  transactionsList: {
    gap: 12,
  },
  transactionItem: {
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  transactionTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.onSurface,
  },
  transactionDate: {
    fontFamily: Theme.typography.body,
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
    marginTop: 2,
  },
  transactionAmountPositive: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.primary,
  },
  transactionAmountNegative: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
  },
});
