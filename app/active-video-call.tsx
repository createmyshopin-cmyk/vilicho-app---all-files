import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Pressable, StatusBar } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { router, useLocalSearchParams } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { RenderModeType, RtcSurfaceView, VideoSourceType } from 'react-native-agora';
import { Theme } from '../constants/Theme';
import { useAgoraRtcSession } from '../hooks/useAgoraRtcSession';

export default function ActiveVideoCallScreen() {
  const params = useLocalSearchParams<{
    hostName?: string;
    hostAvatar?: string;
    hostId?: string;
    channelName?: string;
  }>();

  const hostName = params.hostName ?? 'Host';
  const hostAvatar =
    params.hostAvatar ??
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAKG1KdY1vrmIXII8OsSKoE9Ob0ur2q0-NZ1Wte0mYVROIadiKsVs7tiTwP_9AKfsKUc8XwX3Z0KFToZWv9Au0v1ZeYLztLcOFiE1hRB3Ozn-zNKXCug5xaoZWFbtVrqHqb8CS2VnXEsGngMKcU15BLn03op9zO1VfWVFKlhYigJlU9HciQlp3XS0TyPmH_vgYr7KFQdTfui0wgnsYGPclQ-aIaX-ZJTC3siXPVqCn5xizfiaDJOv6BeiSIZzQv9HLMxxv3ZQ4r1hY';

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  const { joined, error, remoteUid, leave, setMuted, setLocalVideoEnabled, switchCamera } =
    useAgoraRtcSession({
      mode: 'video',
      channelName: params.channelName,
      hostId: params.hostId,
      role: 'host',
    });

  useEffect(() => {
    setMuted(isMuted);
  }, [isMuted, setMuted]);

  useEffect(() => {
    setLocalVideoEnabled(isVideoOn);
  }, [isVideoOn, setLocalVideoEnabled]);

  // Simple flashing red dot for "Live" status
  const pulseOpacity = useSharedValue(1);

  useEffect(() => {
    pulseOpacity.value = withRepeat(
      withTiming(0.2, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulseOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Remote video (Agora) or placeholder */}
      <View style={StyleSheet.absoluteFill}>
        {remoteUid != null && remoteUid > 0 ? (
          <RtcSurfaceView
            style={styles.remoteVideo}
            canvas={{
              uid: remoteUid,
              renderMode: RenderModeType.RenderModeHidden,
              sourceType: VideoSourceType.VideoSourceRemote,
            }}
          />
        ) : (
          <Image source={{ uri: hostAvatar }} style={styles.remoteVideo} />
        )}
        {/* Subtle dark gradient overlay to ensure UI legibility */}
        <LinearGradient
          colors={['rgba(8,14,26,0.6)', 'transparent', 'rgba(8,14,26,0.9)']}
          locations={[0, 0.4, 1]}
          style={StyleSheet.absoluteFillObject}
        />
      </View>

      {/* Top Overlays */}
      <View style={styles.topContainer}>
        
        {/* Left: Host Info */}
        <View style={styles.topLeft}>
          <BlurView intensity={25} tint="dark" style={styles.hostInfoBadge}>
            <View style={styles.hostAvatar}>
              <Image source={{ uri: hostAvatar }} style={styles.fullImage} />
            </View>
            <View>
              <Text style={styles.hostName}>{hostName}</Text>
              <View style={styles.liveIndicatorContainer}>
                <Animated.View style={[styles.liveDot, pulseStyle]} />
                <Text style={styles.liveText}>Live</Text>
              </View>
            </View>
          </BlurView>
        </View>

        {/* Right: PiP and Duration */}
        <View style={styles.topRight}>
          
          <BlurView intensity={30} tint="dark" style={styles.durationBadge}>
            <Text style={styles.durationText}>{error ? '!' : joined ? 'Live' : '…'}</Text>
          </BlurView>

          {/* Local PiP (Picture in Picture) View */}
          {isVideoOn ? (
            <View style={styles.pipContainer}>
              <RtcSurfaceView
                style={styles.fullImage}
                zOrderMediaOverlay
                canvas={{
                  uid: 0,
                  renderMode: RenderModeType.RenderModeHidden,
                  sourceType: VideoSourceType.VideoSourceCamera,
                }}
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.pipGradient}
              />
              <BlurView intensity={40} tint="dark" style={styles.pipMicIcon}>
                <MaterialIcons 
                  name={isMuted ? "mic-off" : "mic"} 
                  size={14} 
                  color={Theme.colors.onSurface} 
                />
              </BlurView>
            </View>
          ) : (
             <View style={[styles.pipContainer, styles.pipMutedVideo]}>
                <MaterialIcons name="videocam-off" size={24} color={Theme.colors.outlineVariant} />
             </View>
          )}

        </View>
      </View>

      {/* Spacer to push controls down */}
      <View style={styles.spacer} />

      {/* Bottom Controls Area */}
      <View style={styles.bottomControlsArea}>
        
        {/* Glassmorphic Multi-Control Bar */}
        <BlurView intensity={25} tint="dark" style={styles.controlBarContainer}>
          
          <Pressable
            onPress={() => switchCamera()}
            style={({ pressed }) => [styles.glassControlButton, pressed && styles.controlPressed]}
          >
            <MaterialIcons name="flip-camera-ios" size={24} color={Theme.colors.onSurface} />
          </Pressable>

          <Pressable 
            onPress={() => setIsVideoOn(!isVideoOn)} 
            style={({ pressed }) => [
              styles.glassControlButton, 
              isVideoOn ? styles.controlActive : styles.controlInactive,
              pressed && styles.controlPressed
            ]}
          >
            <MaterialIcons 
              name={isVideoOn ? "videocam" : "videocam-off"} 
              size={24} 
              color={isVideoOn ? Theme.colors.primary : Theme.colors.onSurfaceVariant} 
            />
          </Pressable>

          <Pressable 
            onPress={() => setIsMuted(!isMuted)} 
            style={({ pressed }) => [
              styles.glassControlButton, 
              !isMuted ? styles.controlActive : styles.controlInactive,
              pressed && styles.controlPressed
            ]}
          >
            <MaterialIcons 
              name={isMuted ? "mic-off" : "mic"} 
              size={24} 
              color={!isMuted ? Theme.colors.primary : Theme.colors.onSurfaceVariant} 
            />
          </Pressable>
        </BlurView>

        {/* Separated End Call Button */}
        <Pressable 
          onPress={() => {
            leave();
            router.push('/post-call');
          }}
          style={({ pressed }) => [
            styles.endCallButton, 
            pressed && { transform: [{ scale: 0.9 }] }
          ]}
        >
          <MaterialIcons name="call-end" size={28} color="#ffffff" />
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
  },
  remoteVideo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    opacity: 0.9,
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 60, // Safe Area Time Bar
    zIndex: 10,
  },
  topLeft: {
    flex: 1,
  },
  hostInfoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    overflow: 'hidden',
    alignSelf: 'flex-start',
  },
  hostAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.primaryDim,
    overflow: 'hidden',
  },
  fullImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  hostName: {
    fontFamily: Theme.typography.headline,
    fontSize: 16,
    fontWeight: 'bold',
    color: Theme.colors.onSurface,
    lineHeight: 20,
    letterSpacing: -0.2, // tracking-tight
  },
  liveIndicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.error,
  },
  liveText: {
    fontFamily: Theme.typography.body,
    fontSize: 12,
    color: Theme.colors.onSurfaceVariant,
  },
  topRight: {
    alignItems: 'flex-end',
    gap: 16,
  },
  durationBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Theme.borderRadius.full,
    overflow: 'hidden',
  },
  durationText: {
    fontFamily: Theme.typography.body,
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.onSurface,
  },
  pipContainer: {
    width: 110, // w-32 equivalent scaled roughly
    height: 160, // h-48 equivalent scaled roughly
    borderRadius: Theme.borderRadius.DEFAULT,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(66, 72, 85, 0.3)', // outline-variant/15
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 8,
  },
  pipMutedVideo: {
    backgroundColor: Theme.colors.surfaceContainerLowest,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pipGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
  },
  pipMicIcon: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  spacer: {
    flex: 1,
  },
  bottomControlsArea: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 40,
    zIndex: 10,
  },
  controlBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginRight: 24,
    padding: 8,
    borderRadius: 36, // rounded-full
    overflow: 'hidden',
  },
  glassControlButton: {
    width: 56, // w-14
    height: 56, // h-14
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlPressed: {
    backgroundColor: 'rgba(30, 38, 55, 0.6)', // surfaceVariant/60
  },
  controlActive: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
  },
  controlInactive: {
    backgroundColor: Theme.colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: 'rgba(66, 72, 85, 0.2)',
  },
  endCallButton: {
    width: 64, // w-16
    height: 64, // h-16
    borderRadius: 32,
    backgroundColor: Theme.colors.error, // red button
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Theme.colors.error,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 8,
  },
});
