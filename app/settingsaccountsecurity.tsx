import GlobalSettingsItem from '@/components/GlobalSettingsItem';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import Header from '../components/Header';
import { COLORS } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

// Settings Account Security Screen
const SettingsAccountSecurity = () => {
  const { colors, dark } = useTheme();

  // Toggles
  const [biometricID, setBiometricID] = useState(false);
  const [faceID, setFaceID] = useState(false);
  const [smsAuth, setSmsAuth] = useState(false);
  const [googleAuth, setGoogleAuth] = useState(false);

  // Handlers (wire these to your navigation / modals)
  const onChangePassword = useCallback(() => {
    // navigate('ChangePassword')
  }, []);

  const onDeviceManagement = useCallback(() => {
    // navigate('DeviceManagement')
  }, []);

  const onDeactivateAccount = useCallback(() => {
    // navigate('DeactivateAccount')
  }, []);

  const onDeleteAccount = useCallback(() => {
    // navigate('DeleteAccountConfirm')
  }, []);

  const SettingsRow = ({ title, subtitle, danger, onPress }: RowProps) => {
  return (
    <TouchableOpacity style={styles.row} activeOpacity={0.75} onPress={onPress}>
      <View style={styles.rowTextBox}>
        <Text style={[styles.rowTitle, danger && styles.rowTitleDanger, { color: danger ? COLORS.red : dark ? COLORS.white : COLORS.greyscale900 }]}>{title}</Text>
        {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
      </View>
      <Feather name="chevron-right" size={20} color="#B8B8B8" />
    </TouchableOpacity>
  );
  };

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar hidden />
        <Header title="Account & Security" />

        <ScrollView
          style={styles.settingsContainer}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Toggles */}
          <GlobalSettingsItem
            title="Biometric ID"
            isNotificationEnabled={biometricID}
            toggleNotificationEnabled={() => setBiometricID(v => !v)}
          />
          <GlobalSettingsItem
            title="Face ID"
            isNotificationEnabled={faceID}
            toggleNotificationEnabled={() => setFaceID(v => !v)}
          />
          <GlobalSettingsItem
            title="SMS Authenticator"
            isNotificationEnabled={smsAuth}
            toggleNotificationEnabled={() => setSmsAuth(v => !v)}
          />
          <GlobalSettingsItem
            title="Google Authenticator"
            isNotificationEnabled={googleAuth}
            toggleNotificationEnabled={() => setGoogleAuth(v => !v)}
          />

          {/* Actions */}
          <SettingsRow
            title="Change Password"
            onPress={onChangePassword}
          />
          <SettingsRow
            title="Device Management"
            subtitle="Manage your account on the various devices you own."
            onPress={onDeviceManagement}
          />
          <SettingsRow
            title="Deactivate Account"
            subtitle="Temporarily deactivate your account. Easily reactivate when you're ready."
            onPress={onDeactivateAccount}
          />
          <SettingsRow
            title="Delete Account"
            subtitle="Permanently remove your account and data. Proceed with caution."
            danger
            onPress={onDeleteAccount}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

type RowProps = {
  title: string;
  subtitle?: string;
  danger?: boolean;
  onPress?: () => void;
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 14,
    gap: 12,
  },
  rowTextBox: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 18,
    fontFamily: 'semiBold',
    color: COLORS.greyscale900,
  },
  rowTitleDanger: {
    color: '#FF4D4F',
  },
  rowSubtitle: {
    marginTop: 6,
    fontSize: 14,
    fontFamily: 'regular',
    lineHeight: 18,
    color: COLORS.grayscale700,
  },
});

export default SettingsAccountSecurity;