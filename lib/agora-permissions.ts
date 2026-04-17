import { PermissionsAndroid, Platform } from 'react-native';

/**
 * Android: request mic (and camera for video) before joinChannel, per Agora voice quickstart.
 * iOS: Agora triggers the system prompt on first capture; ensure usage strings exist in app.json.
 */
export async function ensureAndroidRtcPermissions(opts: { video: boolean }): Promise<boolean> {
  if (Platform.OS !== 'android') return true;

  const needed: Array<typeof PermissionsAndroid.PERMISSIONS.RECORD_AUDIO> = [
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  ];
  if (opts.video) {
    needed.push(PermissionsAndroid.PERMISSIONS.CAMERA);
  }

  for (const permission of needed) {
    const status = await PermissionsAndroid.request(permission);
    if (status !== PermissionsAndroid.RESULTS.GRANTED) {
      return false;
    }
  }
  return true;
}
