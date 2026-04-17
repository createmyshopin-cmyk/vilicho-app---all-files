import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ChannelMediaOptions,
  ChannelProfileType,
  ClientRoleType,
  createAgoraRtcEngine,
  type IRtcEngine,
} from 'react-native-agora';
import { fetchAgoraToken } from '../lib/api-client';
import { ensureAndroidRtcPermissions } from '../lib/agora-permissions';

const STORAGE_UID = 'agora_rtc_uid';

export async function getStableAgoraUid(): Promise<number> {
  const raw = await AsyncStorage.getItem(STORAGE_UID);
  if (raw) {
    const n = parseInt(raw, 10);
    if (n > 0 && n < 0xffffffff) return n;
  }
  const uid = Math.floor(Math.random() * 0xfffffffe) + 1;
  await AsyncStorage.setItem(STORAGE_UID, String(uid));
  return uid;
}

function sanitizeChannelId(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9!#$%&()+\-:;<=>?@[\]^_{|}~,.]/g, '-').slice(0, 64);
  return cleaned.length > 0 ? cleaned : 'channel';
}

export type AgoraSessionMode = 'voice' | 'video';

export type UseAgoraRtcSessionParams = {
  mode: AgoraSessionMode;
  /** Must match the channel your token server uses; defaults to demo-{hostId} */
  channelName?: string;
  hostId?: string;
  /** Passed to your token API; must match how the server builds the RTC token for publishers. */
  role: 'host' | 'audience';
};

/**
 * Initializes Agora RTC, fetches a token from `/api/agora/token`, and joins the channel.
 * Set `EXPO_PUBLIC_AGORA_USE_DEV_JOIN=1` and `EXPO_PUBLIC_AGORA_APP_ID` only if your Agora project has no certificate (token can be empty).
 */
export function useAgoraRtcSession(params: UseAgoraRtcSessionParams) {
  const channelName = useMemo(
    () => sanitizeChannelId(params.channelName ?? `demo-${params.hostId ?? 'user'}`),
    [params.channelName, params.hostId]
  );

  const engineRef = useRef<IRtcEngine | null>(null);
  const [joined, setJoined] = useState(false);
  const [remoteUid, setRemoteUid] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setError(null);

        const allowed = await ensureAndroidRtcPermissions({
          video: params.mode === 'video',
        });
        if (!allowed) {
          setError('Microphone or camera permission was denied.');
          return;
        }

        const uid = await getStableAgoraUid();

        const devAppId = process.env.EXPO_PUBLIC_AGORA_APP_ID;
        const useDevJoin = process.env.EXPO_PUBLIC_AGORA_USE_DEV_JOIN === '1';

        let rtcToken: string;
        let resolvedChannel: string;
        let resolvedAppId: string;

        if (useDevJoin && devAppId) {
          rtcToken = '';
          resolvedChannel = channelName;
          resolvedAppId = devAppId;
        } else {
          const data = await fetchAgoraToken({
            channelName,
            uid,
            role: params.role,
            callType: params.mode === 'video' ? 'video' : 'voice',
          });
          rtcToken = data.rtcToken;
          resolvedChannel = data.channelName;
          resolvedAppId = data.appId;
        }

        if (cancelled) return;

        const engine = createAgoraRtcEngine();
        engineRef.current = engine;

        engine.initialize({ appId: resolvedAppId });
        engine.enableAudio();

        if (params.mode === 'video') {
          engine.enableVideo();
          engine.startPreview();
        } else {
          engine.disableVideo();
        }

        const onJoin = () => setJoined(true);
        const onUserJoined = (_c: unknown, ruid: number) => setRemoteUid(ruid);
        const onUserOffline = () => setRemoteUid(null);
        const onErr = (_code: number, msg: string) =>
          setError(msg && msg.length > 0 ? msg : 'Agora runtime error');

        engine.addListener('onJoinChannelSuccess', onJoin);
        engine.addListener('onUserJoined', onUserJoined);
        engine.addListener('onUserOffline', onUserOffline);
        engine.addListener('onError', onErr);

        const options = new ChannelMediaOptions();
        options.channelProfile = ChannelProfileType.ChannelProfileCommunication;
        options.clientRoleType = ClientRoleType.ClientRoleBroadcaster;
        options.publishMicrophoneTrack = true;
        options.autoSubscribeAudio = true;
        options.publishCameraTrack = params.mode === 'video';
        options.autoSubscribeVideo = params.mode === 'video';

        engine.joinChannel(rtcToken, resolvedChannel, uid, options);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Could not start call');
        }
      }
    })();

    return () => {
      cancelled = true;
      const engine = engineRef.current;
      if (engine) {
        try {
          engine.leaveChannel();
          engine.removeAllListeners();
          engine.release();
        } catch {
          /* ignore */
        }
        engineRef.current = null;
      }
      setJoined(false);
      setRemoteUid(null);
    };
  }, [channelName, params.mode, params.role]);

  const leave = useCallback(() => {
    const engine = engineRef.current;
    if (engine) {
      engine.leaveChannel();
    }
  }, []);

  const setMuted = useCallback((muted: boolean) => {
    engineRef.current?.muteLocalAudioStream(muted);
  }, []);

  const setSpeakerOn = useCallback((on: boolean) => {
    engineRef.current?.setEnableSpeakerphone(on);
  }, []);

  const setLocalVideoEnabled = useCallback((enabled: boolean) => {
    const engine = engineRef.current;
    if (!engine) return;
    if (enabled) {
      engine.muteLocalVideoStream(false);
      engine.startPreview();
    } else {
      engine.muteLocalVideoStream(true);
    }
  }, []);

  const switchCamera = useCallback(() => {
    engineRef.current?.switchCamera();
  }, []);

  return {
    engineRef,
    joined,
    error,
    remoteUid,
    channelName,
    leave,
    setMuted,
    setSpeakerOn,
    setLocalVideoEnabled,
    switchCamera,
  };
}
