import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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


// Settings Data & Analytics Screen
const SettingsDataAnalytics = () => {
  const { colors, dark } = useTheme();

  // Wire these to your navigation or modals
  const onDataUsage = useCallback(() => {
    // navigate('DataUsage')
  }, []);
  const onAdPreferences = useCallback(() => {
    // navigate('AdPreferences')
  }, []);
  const onDownloadMyData = useCallback(() => {
    // navigate('DownloadMyData')
  }, []);

  const SettingsRow = ({ title, subtitle, onPress }: RowProps) => (
    <TouchableOpacity style={styles.row} activeOpacity={0.75} onPress={onPress}>
      <View style={styles.rowTextBox}>
        <Text style={[styles.rowTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>{title}</Text>
        {subtitle ? <Text style={[styles.rowSubtitle, { color: dark ? COLORS.greyscale500 : COLORS.grayscale700 }]}>{subtitle}</Text> : null}
      </View>
      <Feather name="chevron-right" size={20} color={dark ? COLORS.white : "#B8B8B8"} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar hidden />
        <Header title="Data & Analytics" />

        <ScrollView
          style={styles.list}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}>
          <SettingsRow
            title="Data Usage"
            subtitle="Control how your data is used for analytics. Customize your preferences."
            onPress={onDataUsage}
          />
          <SettingsRow
            title="Ad Preferences"
            subtitle="Manage ad personalization settings. Tailor your ad experience."
            onPress={onAdPreferences}
          />
          <SettingsRow
            title="Download My Data"
            subtitle="Request a copy of your data. Your information, your control."
            onPress={onDownloadMyData}
          />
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
  list: {
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  rowTextBox: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontFamily: 'semiBold',
    color: COLORS.greyscale900,
  },
  rowSubtitle: {
    marginTop: 6,
    fontSize: 14,
    fontFamily: 'regular',
    lineHeight: 18,
    color: COLORS.grayscale700
  },
});

export default SettingsDataAnalytics;