import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView, StatusBar, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../constants/Theme';

// Mock Data
const ONLINE_HOSTS = [
  { id: '1', name: 'Maya', rate: 15, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpxlh1YiAx4CvxSM0E8Ye8e6SG0E3ZFg7CqurKWk9kuEHvN3qA--QfMiTZwk0teEVsAYuwvp_vOrfv-KOc_mP55jEnMPtl0DFMEVW6pI8PKw2lwRxGIMETwWkr8XBHvNgaVFMSXKfU7NhtQZNTqi-EYlLPL6PQMX288I2tdfC9stFyE8teulJHfZntuMcNBpzFzz2L8l-fvsKbNycaA3EM4EujyvztBHX2iBM3_Sza5A7ADC98FQChVO2rwRckzwZgxcuqZno5tlA' },
  { id: '2', name: 'Sarah', rate: 12, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOsS8mGFK5pxj5spQKvhYz20Uh58ngxZ_jbgnlsK43XBIGpWjDXsKUV74KeKDqtaWYdu_hTZn66SUh14oJ4N4L9fG3zoMyWCiDGD3XmyCFUfpfoJWGV4rlI0jOonhJxBkP-1RiNthijMnjipxdMMeG9L-TbpiooDjr9ak_QFq1BGAZlw72tBJLGtnXtIG6ehVn8joiS5oUF5dljdtzu-Z3jOpRqjQguQUKczgUKuC_zxmvOCaIooyX9sTmoElLrZxnYokD9HOex-Y' },
  { id: '3', name: 'David', rate: 20, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpQLZfOqkWvGVf4q9oxK6Jj9NlzdA806UdvaL6hIfLG29I7M207LG0eFqJ2cQCcyGMmHO6mDCWlqqQ7M42gyxexn5Ma1b1GvGQPwtJsw65oA0Wa4dGdxhuWUQBBaiPiJBbEutaapCxkxM-E-M-Fqbq-F1GAk-5cHT_yazfdlmJ7rV7S9xyjdPJWTZWKxLNsDPaHtYc64hoBs9B42gG-XYyYCOyZEOSogtRgB9RoGsp57PvdLzIxp8Ta-4cuC7kJKxmgZqNydylg7c' },
  { id: '4', name: 'Elena', rate: 10, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWoicmpoZBGlhOJK5sju1ykGROvsmUgPuiWRRjF1PLe6eCMckGSVEH75t-bdMxoqN8Ize76DXiaT1o1kn49UOtMQAa_XgPYvlTzMQlR5nA0cCkLYCRJkhfapo3qeGwuiWXT3NVUOwG9bXh_Lr8UEw_yd0oiMxWhHDnEy0aQ0z272WuNTdiJoc6pTBxzJ5Pj4cJt0eLY_T1x1YZMt94UllW1zXTwUo2viLcIqzFm5JVVmjOX3ahJXLN6i0ucrmef6SHDaelH9e_Gw4' },
  { id: '5', name: 'Chloe', rate: 18, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIJlPiLz1e17yPtW4qrNsL-1eNptL0MxLM2PxM-sOvm-9n3VVGpHxgUGbk_3N_CbSob4YHZvS9NeWUJDBgI2tD7il6GLBALjVokA21HGHFR4_j-lPUtDIHUTea8DXNgcPYwO48ySEGRNrwZjaYCLud5Y_PBLoTTWORbm6nL6p-G5aT-Sdxjc6f1GhDOixbFF7S9O2UV2H6XD2byNIgYvcJBVZgkSu2_TOPrxR8VDJqC9IjD3xIWFlN9LMnSgZH6VeasTSr9L5S7Lc' },
];

const TOP_HOSTS = [
  {
    id: '1',
    name: 'Jasmine T.',
    category: 'Voice Chat & Companion',
    rating: 4.9,
    rate: 25,
    tags: ['Listening', 'Advice', 'Humor'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1Iy2QnNcWKcqXsUbTfFhhAqjd1UqfFB00kVewWBCm4x3N7aqZHlfos-q5TxXDGtjAcztToqUuiDyePjJ8A_e2xyTc7eLOgcA6V86tlkvNcHaefY1HcFc6saSo6h6IkT7lFcwKwcWXkJlzbOm2ohfcYvG87ybN3VkVpyUdjwF3MMQpqTyOVSy3whoYu1FEzKEuDRipis-9_BV5iL5OKZ0tN7See9Jok_23MpAENhCTDsqPWAsY-jrvsfFCgdUEMMVKZKRtAhPKv-c'
  },
  {
    id: '2',
    name: 'Marcus R.',
    category: 'Deep Conversations',
    rating: 4.8,
    rate: 18,
    tags: ['Philosophy', 'Life Coaching'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDMYDYcuxVOZ1MoXjQxcmYPPYJ5llPixKOdMLHg4LdV6GRR8CYlNjsIlvRjCG5sjJTUHnc_s896tPFqvjelfwtgcCuVLIyC1U46oc_j7dQEuyJaJxWcVDj6VVbNtKC7Gvz0CowgVGXzH7ZknroqYZEMaHv8Ob-pAKULhXrny7_VtsyLwQmSHUck0NpEBvyqZGqkUhDfxxoPloVJcty6WUIyE4-BiKE51JlwCGfIoGvTtumC0e2dvwcYS5W8j5Lyct_wLNl1dYXej8'
  }
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* TopAppBar */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVcL3yYhWeSTVb0SVRVeJBluxhgUz_TPTg4AKFffioI4b2fLXXkn4KcrBwzXU1JYpb_s0pU_m9Ccs-lcgNSQaKX-t32XN9FxxsYb4SJrYpZz7l6gMejo3R_zjmWWRv9ISDZE8AB9SUFZjlWhy1e_M7A1wFdrRB-B6hY4cripZaX8lv4x2dPTxroPujLGwxFkCvs8AtuoCTvTrHlTH4Kok74QY2Ap2Zj1ONTPn35f-E6O4FgUsnWaPdWxo4hcsIeUnY9sj5mrsH6AY' }} 
              style={styles.avatarImage} 
            />
          </View>
          <Text style={styles.greeting}>Good evening, Alex</Text>
        </View>

        <Pressable
          onPress={() => router.push('/(tabs)/wallet')}
          style={({ pressed }) => [styles.coinBadge, pressed && styles.pressed]}
        >
          <MaterialIcons name="generating-tokens" size={18} color="#F59E0B" />
          <Text style={styles.coinBadgeText}>2,450 Coins</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Online Now Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Online Now</Text>
            <Pressable>
              <Text style={styles.viewAllText}>View All</Text>
            </Pressable>
          </View>

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={ONLINE_HOSTS}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.onlineListContainer}
            renderItem={({ item }) => (
              <Pressable 
                style={({ pressed }) => [styles.onlineHostItem, pressed && styles.pressedHost]}
                onPress={() => router.push({
                  pathname: '/active-call',
                  params: {
                    hostName: item.name,
                    hostAvatar: item.avatar,
                    hostId: item.id,
                    channelName: `call-${item.id}`,
                  },
                })}
              >
                <View style={styles.onlineAvatarWrapper}>
                  <Image source={{ uri: item.avatar }} style={styles.onlineAvatar} />
                  <View style={styles.onlineStatusDot} />
                </View>
                <Text style={styles.onlineHostName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.onlineRateRow}>
                  <MaterialIcons name="generating-tokens" size={12} color="#F59E0B" />
                  <Text style={styles.onlineRateText}>{item.rate}/min</Text>
                </View>
              </Pressable>
            )}
          />
        </View>

        {/* Top Rated Hosts Section */}
        <View style={[styles.sectionContainer, styles.mb100]}>
          <Text style={[styles.sectionTitle, styles.mb16]}>Top Rated Hosts</Text>
          
          <View style={styles.topHostsList}>
            {TOP_HOSTS.map((host) => (
              <Pressable 
                key={host.id} 
                style={({ pressed }) => [styles.largeHostCard, pressed && styles.pressedCard]}
                onPress={() => router.push({
                  pathname: '/active-call',
                  params: {
                    hostName: host.name,
                    hostAvatar: host.cover,
                    hostId: host.id,
                    channelName: `call-${host.id}`,
                  },
                })}
              >
                
                {/* Cover Image Area */}
                <View style={styles.coverImageContainer}>
                  <Image source={{ uri: host.cover }} style={styles.coverImage} />
                  <LinearGradient
                    colors={['transparent', Theme.colors.surfaceContainerHigh]}
                    style={styles.coverGradient}
                  />
                  <View style={styles.ratingBadge}>
                    <MaterialIcons name="star" size={14} color="#FBBF24" />
                    <Text style={styles.ratingText}>{host.rating}</Text>
                  </View>
                </View>

                {/* Details Area */}
                <View style={styles.detailsContainer}>
                  <View style={styles.detailsHeader}>
                    <View>
                      <Text style={styles.hostName}>{host.name}</Text>
                      <Text style={styles.hostCategory}>{host.category}</Text>
                    </View>
                    <View style={styles.rateBox}>
                      <Text style={styles.rateValue}>{host.rate}</Text>
                      <Text style={styles.rateLabel}>Coins/min</Text>
                    </View>
                  </View>

                  {/* Tags */}
                  <View style={styles.tagsContainer}>
                    {host.tags.map((tag, index) => (
                      <View key={index} style={styles.tagBadge}>
                        <Text style={styles.tagText}>{tag}</Text>
                      </View>
                    ))}
                  </View>

                  {/* Call Now Button */}
                  <LinearGradient
                    colors={[Theme.colors.primary, Theme.colors.primaryDim]}
                    style={styles.callButton}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <MaterialIcons name="call" size={20} color={Theme.colors.surfaceContainerLowest} />
                    <Text style={styles.callButtonText}>Call Now</Text>
                  </LinearGradient>

                </View>
              </Pressable>
            ))}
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
    paddingTop: 60, // Safe Area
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
    fontWeight: 'bold',
    color: '#a78bfa', // violet-400
  },
  coinBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surfaceContainerHighest,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Theme.borderRadius.full,
  },
  coinBadgeText: {
    fontFamily: Theme.typography.label,
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.onSurface,
    marginLeft: 8,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  scrollContent: {
    paddingTop: Theme.spacing.lg,
    paddingBottom: 140, // TAB BAR PADDING
  },
  sectionContainer: {
    marginBottom: Theme.spacing.xl,
  },
  mb100: {
    marginBottom: 100, // extra to clear safe area fully on scroll
  },
  mb16: {
    marginBottom: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontFamily: Theme.typography.headline,
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
  },
  viewAllText: {
    fontFamily: Theme.typography.label,
    fontSize: 14,
    color: Theme.colors.primary,
  },
  onlineListContainer: {
    paddingHorizontal: Theme.spacing.md,
    gap: 24,
  },
  onlineHostItem: {
    alignItems: 'center',
    width: 80,
  },
  pressedHost: {
    opacity: 0.8,
  },
  onlineAvatarWrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  onlineAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  onlineStatusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    backgroundColor: '#22c55e', // green-500
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Theme.colors.surface,
  },
  onlineHostName: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.onSurface,
  },
  onlineRateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  onlineRateText: {
    fontFamily: Theme.typography.body,
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
    marginLeft: 4,
  },
  topHostsList: {
    paddingHorizontal: Theme.spacing.md,
    gap: 24,
  },
  largeHostCard: {
    backgroundColor: Theme.colors.surfaceContainerHigh,
    borderRadius: Theme.borderRadius.DEFAULT,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 8,
  },
  pressedCard: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },
  coverImageContainer: {
    height: 256, // 64 in tailwind
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  coverGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120, // tall gradient for smooth fade into the card content
  },
  ratingBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(30, 38, 55, 0.8)', // surface-variant
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.borderRadius.full,
  },
  ratingText: {
    fontFamily: Theme.typography.label,
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.onSurface,
    marginLeft: 4,
  },
  detailsContainer: {
    marginTop: -48, // overlap visual (-mt-12)
    backgroundColor: Theme.colors.surfaceContainerHigh,
    borderTopLeftRadius: Theme.borderRadius.DEFAULT,
    borderTopRightRadius: Theme.borderRadius.DEFAULT,
    padding: 24,
    zIndex: 10,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  hostName: {
    fontFamily: Theme.typography.headline,
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
  },
  hostCategory: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.onSurfaceVariant,
    marginTop: 2,
  },
  rateBox: {
    alignItems: 'flex-end',
  },
  rateValue: {
    fontFamily: Theme.typography.label,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.primary,
  },
  rateLabel: {
    fontFamily: Theme.typography.label,
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  tagBadge: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.full,
  },
  tagText: {
    fontFamily: Theme.typography.label,
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
  },
  callButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButtonText: {
    fontFamily: Theme.typography.headline,
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.surfaceContainerLowest, // pure black text for highest contrast on primary gradient
    marginLeft: 8,
  },
});
