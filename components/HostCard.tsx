import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { MaterialIcons } from '@expo/vector-icons';
import { Theme } from '../constants/Theme';

export interface Host {
  id: string;
  name: string;
  avatarUrl: string;
  status: 'online' | 'busy' | 'offline';
  price: string;
  category: 'Voice Chat' | 'Video Chat' | 'Gaming' | 'Education';
}

interface HostCardProps {
  host: Host;
  style?: ViewStyle;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Voice Chat': return 'mic';
    case 'Video Chat': return 'videocam';
    case 'Gaming': return 'sports-esports';
    case 'Education': return 'school';
    default: return 'person';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return Theme.colors.success;
    case 'busy': return Theme.colors.error;
    case 'offline': return Theme.colors.outline;
    default: return Theme.colors.outline;
  }
};

export const HostCard: React.FC<HostCardProps> = ({ host, style }) => {
  return (
    <Pressable style={({ pressed }) => [styles.container, style, pressed && styles.pressed]}>
      <Image source={{ uri: host.avatarUrl }} style={styles.image} />
      
      {/* Gradient Overlay */}
      <LinearGradient
        colors={['transparent', Theme.colors.surfaceContainerLowest]}
        locations={[0.2, 1]}
        style={styles.gradient}
      />

      {/* Online Status Badge */}
      <BlurView intensity={20} tint="dark" style={styles.statusBadge}>
        <View style={[styles.statusDot, { backgroundColor: getStatusColor(host.status), shadowColor: getStatusColor(host.status) }]} />
        <Text style={styles.statusText}>
          {host.status === 'online' ? 'Online' : host.status === 'busy' ? 'In Call' : 'Offline'}
        </Text>
      </BlurView>

      {/* Price Badge */}
      <BlurView intensity={20} tint="dark" style={styles.priceBadge}>
        <Text style={styles.priceText}>{host.price} / min</Text>
      </BlurView>

      {/* Info Container */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1}>{host.name}</Text>
        <View style={styles.categoryRow}>
          <MaterialIcons name={getCategoryIcon(host.category) as any} size={14} color={Theme.colors.onSurfaceVariant} />
          <Text style={styles.categoryText}>{host.category}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: Theme.borderRadius.DEFAULT,
    overflow: 'hidden',
    aspectRatio: 1, // Makes it square
    position: 'relative',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  statusBadge: {
    position: 'absolute',
    top: Theme.spacing.sm + 4,
    left: Theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 38, 55, 0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.full,
    overflow: 'hidden',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 3,
  },
  statusText: {
    fontSize: 12,
    color: Theme.colors.onSurface,
    fontWeight: '500',
  },
  priceBadge: {
    position: 'absolute',
    top: Theme.spacing.sm + 4,
    right: Theme.spacing.sm,
    backgroundColor: 'rgba(30, 38, 55, 0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.full,
    overflow: 'hidden',
  },
  priceText: {
    fontSize: 12,
    color: Theme.colors.primary,
    fontWeight: '600',
  },
  infoContainer: {
    position: 'absolute',
    bottom: Theme.spacing.sm,
    left: Theme.spacing.sm,
    right: Theme.spacing.sm,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    marginBottom: 4,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
    marginLeft: 4,
  },
});
