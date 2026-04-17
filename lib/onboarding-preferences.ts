import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_LANG = '@onboarding_preferred_language_v1';
const KEY_GENDER = '@onboarding_gender_v1';

export type LanguageCode = 'ml' | 'ta' | 'kn' | 'en';

export type GenderPreference = 'male' | 'female' | 'unspecified';

export const LANGUAGE_OPTIONS: {
  code: LanguageCode;
  labelEnglish: string;
  labelNative: string;
}[] = [
  { code: 'ml', labelEnglish: 'Malayalam', labelNative: 'മലയാളം' },
  { code: 'ta', labelEnglish: 'Tamil', labelNative: 'தமிழ்' },
  { code: 'kn', labelEnglish: 'Kannada', labelNative: 'ಕನ್ನಡ' },
  { code: 'en', labelEnglish: 'English', labelNative: 'English' },
];

export async function setPreferredLanguage(code: LanguageCode): Promise<void> {
  await AsyncStorage.setItem(KEY_LANG, code);
}

export async function getPreferredLanguage(): Promise<LanguageCode | null> {
  const v = await AsyncStorage.getItem(KEY_LANG);
  if (v === 'ml' || v === 'ta' || v === 'kn' || v === 'en') return v;
  return null;
}

export async function setGenderPreference(g: GenderPreference): Promise<void> {
  await AsyncStorage.setItem(KEY_GENDER, g);
}

export async function getGenderPreference(): Promise<GenderPreference | null> {
  const v = await AsyncStorage.getItem(KEY_GENDER);
  if (v === 'male' || v === 'female' || v === 'unspecified') return v;
  return null;
}

export async function clearOnboardingPreferences(): Promise<void> {
  await AsyncStorage.multiRemove([KEY_LANG, KEY_GENDER]);
}
