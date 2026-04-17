import { Platform } from 'react-native';

let authInstance: any = null;
let dbInstance: any = null;

// Native Firebase: default app is configured from google-services.json (Android) / GoogleService-Info.plist (iOS)
// via @react-native-firebase/app — do not call initializeApp() when using those files (Play Integrity / OAuth need native merge).
if (Platform.OS !== 'web') {
  const auth = require('@react-native-firebase/auth').default;
  const firestore = require('@react-native-firebase/firestore').default;

  authInstance = auth();
  dbInstance = firestore();
}

export { authInstance as auth, dbInstance as db };
