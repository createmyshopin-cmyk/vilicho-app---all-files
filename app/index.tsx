import { Redirect } from 'expo-router';

export default function Index() {
  // Directly point the app entry to our login flow sequence
  return <Redirect href="/login" />;
}
