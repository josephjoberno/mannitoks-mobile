import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback } from 'react';
import { Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import Header from '../components/Header';
import { COLORS } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

type RowProps = {
  title: string;
  subtitle?: string;
  onPress?: () => void;
};

// Settings  Help & Support Screen
const SettingsHelpSupport = () => {
  const { colors, dark } = useTheme();
  const navigation = useNavigation<NavigationProp<any>>();

  // Replace with your actual routes/URLs
  const onFAQ = useCallback(() => {
     navigation.navigate("settingsfaq")
  }, [navigation]);
  const onContactSupport = useCallback(() => {
    navigation.navigate("settingscontactsupport")
  }, [navigation]);
  const onPrivacy = useCallback(() => {
    navigation.navigate("settingsprivacypolicy")
  }, [navigation]);
  const onTerms = useCallback(() => {
    navigation.navigate("settingstermsofservice")
  }, [navigation]);
  const onPartner = useCallback(() => {
    // navigate('PartnerProgram')
  }, []);
  const onJobs = useCallback(() => {
    // navigate('Jobs') or Linking.openURL('https://yourdomain.com/careers')
  }, []);
  const onAccessibility = useCallback(() => {
    // navigate('Accessibility')
  }, []);
  const onFeedback = useCallback(() => {
    // navigate('Feedback') or Linking.openURL('mailto:feedback@yourdomain.com')
  }, []);
  const onAbout = useCallback(() => {
    // navigate('About')
  }, []);
  const onRateUs = useCallback(() => {
    // Replace with your real store URLs
    const IOS_URL = 'https://apps.apple.com/app/idXXXXXXXXX?action=write-review';
    const ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.your.app';
    Linking.openURL(Platform.OS === 'ios' ? IOS_URL : ANDROID_URL);
  }, []);
  const onWebsite = useCallback(() => {
    Linking.openURL('https://yourdomain.com');
  }, []);
  const onSocial = useCallback(() => {
    // open your Linktree / socials hub
    Linking.openURL('https://linktr.ee/yourbrand');
  }, []);

  const SettingsRow = ({ title, subtitle, onPress }: RowProps) => (
  <TouchableOpacity style={styles.row} activeOpacity={0.75} onPress={onPress}>
    <View style={styles.rowTextBox}>
      <Text style={[styles.rowTitle, { color: dark ? COLORS.white : '#0F0F0F'  }]}>{title}</Text>
      {subtitle ? <Text style={[styles.rowSubtitle, { color: dark ? COLORS.white : '#8C8C8C' }]}>{subtitle}</Text> : null}
    </View>
    <Feather name="chevron-right" size={20} color={dark ? COLORS.white : "#B8B8B8"} />
  </TouchableOpacity>
);

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar hidden />
        <Header title="Help & Support" />

        <ScrollView
          style={styles.list}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}>
          <SettingsRow title="FAQ" onPress={onFAQ} />
          <SettingsRow title="Contact Support" onPress={onContactSupport} />
          <SettingsRow title="Privacy Policy" onPress={onPrivacy} />
          <SettingsRow title="Terms of Service" onPress={onTerms} />
          <SettingsRow title="Partner" onPress={onPartner} />
          <SettingsRow title="Job Vacancy" onPress={onJobs} />
          <SettingsRow title="Accessibility" onPress={onAccessibility} />
          <SettingsRow title="Feedback" onPress={onFeedback} />
          <SettingsRow title="About us" onPress={onAbout} />
          <SettingsRow title="Rate us" onPress={onRateUs} />
          <SettingsRow title="Visit Our Website" onPress={onWebsite} />
          <SettingsRow title="Follow us on Social Media" onPress={onSocial} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  area: { 
    flex: 1, 
    backgroundColor: COLORS.white 
  },
  container: { 
    flex: 1, 
    backgroundColor: COLORS.white, 
    padding: 16
  },
  list: { 
    marginVertical: 16 
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  rowTextBox: { 
    flex: 1 
  },
  rowTitle: { 
    fontSize: 16, 
    fontFamily: 'bold', 
    color: '#0F0F0F' 
},
  rowSubtitle: { 
    marginTop: 6, 
    fontSize: 13, 
    fontFamily: "regular",
    lineHeight: 18, 
    color: '#8C8C8C'
  },
});

export default SettingsHelpSupport;