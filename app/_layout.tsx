import { FONTS } from '@/constants/fonts';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { LogBox } from 'react-native';
import 'react-native-reanimated';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

//Ignore all log notifications
LogBox.ignoreAllLogs();

export default function RootLayout() {
  const [loaded] = useFonts(FONTS);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="welcome" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="settingsnotifications" />
          <Stack.Screen name="settingsaccountsecurity" />
          <Stack.Screen name="settingsappappearence" />
          <Stack.Screen name="settingsapplanguage" />
          <Stack.Screen name="settingscontactsupport" />
          <Stack.Screen name="settingsdataanalytics" />
          <Stack.Screen name="settingsfaq" />
          <Stack.Screen name="settingshelpsupport" />
          <Stack.Screen name="settingslinkedaccounts" />
          <Stack.Screen name="settingsmyprofile" />
          <Stack.Screen name="settingspaymentmethods" />
          <Stack.Screen name="settingsprivacypolicy" />
          <Stack.Screen name="settingstermsofservice" />
          <Stack.Screen name="(tabs)" />
        </Stack>
    </ThemeProvider>
  );
}