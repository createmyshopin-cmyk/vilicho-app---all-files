import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@firebase_phone_verification_id_v1';

export async function setPhoneVerificationId(id: string): Promise<void> {
  await AsyncStorage.setItem(KEY, id);
}

export async function getPhoneVerificationId(): Promise<string | null> {
  return AsyncStorage.getItem(KEY);
}

export async function clearPhoneVerificationId(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
