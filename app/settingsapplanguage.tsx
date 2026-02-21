import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';

import { COLORS, icons } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';

/**
 * Simple language model
 */
type Language = {
  code: string;
  label: string;
  flagUri: string; // using CDN flags to avoid asset wiring; swap to your local icons if you prefer
};

const LANGUAGES: Language[] = [
  { code: 'en-US', label: 'English (US)', flagUri: 'https://flagcdn.com/w40/us.png' },
  { code: 'en-UK', label: 'English (UK)', flagUri: 'https://flagcdn.com/w40/gb.png' },
  { code: 'zh', label: 'Mandarin', flagUri: 'https://flagcdn.com/w40/cn.png' },
  { code: 'es', label: 'Spanish', flagUri: 'https://flagcdn.com/w40/es.png' },
  { code: 'hi', label: 'Hindi', flagUri: 'https://flagcdn.com/w40/in.png' },
  { code: 'fr', label: 'French', flagUri: 'https://flagcdn.com/w40/fr.png' },
  { code: 'ar', label: 'Arabic', flagUri: 'https://flagcdn.com/w40/ae.png' },
  { code: 'ru', label: 'Russian', flagUri: 'https://flagcdn.com/w40/ru.png' },
  { code: 'ja', label: 'Japanese', flagUri: 'https://flagcdn.com/w40/jp.png' },
];

// Settings App Language
const SettingsAppLanguage: React.FC = () => {
  const { dark } = useTheme();
  const [selected, setSelected] = useState<string>('en-US');

  const bg = useMemo(() => (dark ? COLORS.dark1 : COLORS.tertiaryWhite), [dark]);
  const textColor = useMemo(() => (dark ? COLORS.white : COLORS.greyscale900), [dark]);
  const cardColor = useMemo(() => (dark ? COLORS.dark2 ?? COLORS.dark1 : COLORS.white), [dark]);
  /**
   * Header
   */
  const RenderHeader = () => {
    const navigation = useNavigation<NavigationProp<any>>();
    return (
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              source={icons.back}
              resizeMode="contain"
              style={[styles.backIcon, { tintColor: textColor }]}
            />
          </TouchableOpacity>
        </View>
        <Text style={[styles.headerTitle, { color: textColor }]}>App Language</Text>
        {/* Right spacer to balance the back button */}
        <Text style={{ opacity: 0 }}>____</Text>
      </View>
    );
  };

  /**
   * single row
   */
  const LanguageRow = ({ item }: { item: Language }) => {
    const isSelected = selected === item.code;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setSelected(item.code)}
        style={[
          styles.row,
          {
            backgroundColor: cardColor,
            borderColor: isSelected ? COLORS.primary : (dark ? COLORS.dark3 ?? COLORS.dark1 : COLORS.grayscale100),
            borderWidth: isSelected ? 1.5 : 0,
          },
        ]}
      >
        <View style={styles.rowLeft}>
          <Image source={{ uri: item.flagUri }} style={styles.flag} resizeMode="cover" />
          <Text style={[styles.rowText, { color: textColor }]}>{item.label}</Text>
        </View>

        {isSelected ? (
          <Image
            source={icons.check2} 
            style={[styles.checkIcon, { tintColor: COLORS.primary }]}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.checkIconPlaceholder} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: bg }]}>
      <View style={[styles.container, { backgroundColor: bg }]}>
        <RenderHeader />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 16 }}>
          {LANGUAGES.map(lang => (
            <LanguageRow key={lang.code} item={lang} />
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
    paddingHorizontal: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 40,
  },
  backIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.black,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'bold',
    color: COLORS.black,
  },

  // list row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12 as unknown as number, // RN <0.73: remove; else keep gap
  },
  flag: {
    width: 44,
    height: 32,
    borderRadius: 6,
    overflow: 'hidden',
  },
  rowText: {
    fontSize: 16,
    fontFamily: 'semiBold',
    color: COLORS.greyscale900,
  },
  checkIcon: {
    width: 22,
    height: 22,
    marginLeft: 'auto',
  },
  checkIconPlaceholder: {
    width: 22,
    height: 22,
    marginLeft: 'auto',
  },
});

export default SettingsAppLanguage;