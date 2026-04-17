import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Pressable, SafeAreaView, Platform } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Theme } from '../constants/Theme';
import { useAgoraRtcSession } from '../hooks/useAgoraRtcSession';

export default function ActiveCallScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    hostName: string;
    hostAvatar: string;
    hostId?: string;
    channelName?: string;
  }>();
  
  // Default values for simulation
  const hostName = params.hostName || 'Host Member';
  const hostAvatar = params.hostAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpxlh1YiAx4CvxSM0E8Ye8e6SG0E3ZFg7CqurKWk9kuEHvN3qA--QfMiTZwk0teEVsAYuwvp_vOrfv-KOc_mP55jEnMPtl0DFMEVW6pI8PKw2lwRxGIMETwWkr8XBHvNgaVFMSXKfU7NhtQZNTqi-EYlLPL6PQMX288I2tdfC9stFyE8teulJHfZntuMcNBpzFzz2L8l-fvsKbNycaA3EM4EujyvztBHX2iBM3_Sza5A7ADC98FQChVO2rwRckzwZgxcuqZno5tlA';

  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  const { joined, error, leave, setMuted, setSpeakerOn } = useAgoraRtcSession({
    mode: 'voice',
    channelName: params.channelName,
    hostId: params.hostId,
    role: 'host',
  });

  useEffect(() => {
    setMuted(isMuted);
  }, [isMuted, setMuted]);

  useEffect(() => {
    setSpeakerOn(isSpeaker);
  }, [isSpeaker, setSpeakerOn]);

  // Call duration timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const endCall = () => {
    leave();
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Background with blur/gradient for premium feel */}
      <Image source={{ uri: hostAvatar }} style={styles.backgroundImage} blurRadius={50} />
      <LinearGradient
        colors={['rgba(8, 14, 26, 0.4)', 'rgba(8, 14, 26, 0.95)', '#080E1A']}
        style={styles.gradientOverlay}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Top Header */}
        <View style={styles.header}>
          <Pressable onPress={() => { /* Minimize call logic */ }} style={styles.iconButton}>
            <MaterialIcons name="keyboard-arrow-down" size={28} color={Theme.colors.onSurface} />
          </Pressable>
          <View style={styles.encryptionBadge}>
            <MaterialIcons name="lock" size={12} color={Theme.colors.primary} />
            <Text style={styles.encryptionText}>End-to-end Encrypted</Text>
          </View>
          <View style={{ width: 44 }} /> {/* Balance space */}
        </View>

        {/* Center Profile Area */}
        <View style={styles.profileArea}>
          <View style={styles.avatarGlow}>
            <Image source={{ uri: hostAvatar }} style={styles.mainAvatar} />
          </View>
          <Text style={styles.hostName}>{hostName}</Text>
          <Text style={styles.callStatus}>
            {error ? error : joined ? formatTime(secondsElapsed) : 'Connecting…'}
          </Text>
        </View>

        {/* Bottom Controls */}
        <View style={styles.controlsContainer}>
          <View style={styles.controlsRow}>
            {/* Speaker Button */}
            <Pressable 
              onPress={() => setIsSpeaker(!isSpeaker)} 
              style={[styles.controlButton, isSpeaker && styles.controlButtonActive]}
            >
              <Ionicons 
                name={isSpeaker ? "volume-high" : "volume-medium"} 
                size={24} 
                color={isSpeaker ? Theme.colors.surfaceContainerLowest : Theme.colors.onSurface} 
              />
            </Pressable>

            {/* Mute Button */}
            <Pressable 
              onPress={() => setIsMuted(!isMuted)} 
              style={[styles.controlButton, isMuted && styles.controlButtonActive]}
            >
              <Ionicons 
                name={isMuted ? "mic-off" : "mic"} 
                size={24} 
                color={isMuted ? Theme.colors.surfaceContainerLowest : Theme.colors.onSurface} 
              />
            </Pressable>
          </View>

          {/* End Call Button */}
          <Pressable onPress={endCall} style={({ pressed }) => [styles.endCallButton, pressed && styles.pressed]}>
            <MaterialIcons name="call-end" size={32} color="#ffffff" />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080E1A',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.6,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 16,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  encryptionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 38, 55, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  encryptionText: {
    fontFamily: Theme.typography.label,
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
    marginLeft: 6,
  },
  profileArea: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  avatarGlow: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(167, 139, 250, 0.15)', // violet glow
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  mainAvatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: Theme.colors.surfaceContainerLowest,
  },
  hostName: {
    fontFamily: Theme.typography.headline,
    fontSize: 32,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    marginBottom: 8,
  },
  callStatus: {
    fontFamily: Theme.typography.headline,
    fontSize: 20,
    color: Theme.colors.onSurfaceVariant,
    fontWeight: '500',
  },
  controlsContainer: {
    paddingHorizontal: 32,
    paddingBottom: 48,
    alignItems: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 40,
    marginBottom: 40,
  },
  controlButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  controlButtonActive: {
    backgroundColor: Theme.colors.onSurface,
  },
  endCallButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#ef4444', // Red-500
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  pressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.9,
  },
});
