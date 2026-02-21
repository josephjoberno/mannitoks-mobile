import GlobalSettingsItem from '@/components/GlobalSettingsItem';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import Header from '../components/Header';
import { COLORS } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

// Settings Notifications Screen
const SettingsNotifications = () => {
  const { colors } = useTheme();

  // Individual notification toggles (for Mannitoks use case)
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    'Transaction Alerts': true,
    'Money Received Notifications': true,
    'Transfer Successful Alerts': true,
    'Failed Transfer Alerts': true,
    'Exchange Rate Updates': false,
    'Promotional Offers': true,
    'Bill Payment Reminders': false,
    'Security Alerts': true,
    'Account Verification Updates': true,
    'Weekly Spending Summary': false,
    'App Updates and News': true,
    'Nearby Agent Notifications': false,
    'Referral Rewards': true,
    'Payment Request Notifications': true,
  });

  const toggleItem = useCallback((key: string) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const items = useMemo(() => Object.keys(toggles), [toggles]);

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar hidden />
        <Header title="Notifications" />
        <ScrollView
          style={styles.settingsContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          {/* Notification categories */}
          {items.map((label) => (
            <GlobalSettingsItem
              key={label}
              title={label}
              isNotificationEnabled={toggles[label]}
              toggleNotificationEnabled={() => toggleItem(label)}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 16,
  },
  settingsContainer: {
    marginVertical: 16,
  },
});

export default SettingsNotifications;
