import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { COLORS } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

type ThemeOption = 'system' | 'light' | 'dark';

// Settings Appearance Screen
const SettingsAppearance = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  // Your provider should expose: dark (boolean), colors (palette), setScheme('light'|'dark'|'system'), and ideally scheme (current value)
  const themeCtx: any = useTheme();
  const { dark, colors, setScheme } = themeCtx;

  // Try to read current scheme from context; fallback based on `dark`
  const currentScheme: ThemeOption = (themeCtx?.scheme as ThemeOption) ?? (dark ? 'dark' : 'light');

  const [theme, setTheme] = useState<ThemeOption>(currentScheme); // shown on the row
  const [sheetOpen, setSheetOpen] = useState(false);
  const [pending, setPending] = useState<ThemeOption>(currentScheme);

  // Keep local state in sync if provider scheme changes elsewhere
  useEffect(() => {
    const next = (themeCtx?.scheme as ThemeOption) ?? (dark ? 'dark' : 'light');
    setTheme(next);
    setPending(next);
  }, [themeCtx?.scheme, dark]);

  const themeLabel = useMemo(() => {
    switch (theme) {
      case 'system': return 'System Default';
      case 'light': return 'Light';
      case 'dark': return 'Dark';
    }
  }, [theme]);

  const applyTheme = (value: ThemeOption) => {
    // Apply to provider, then mirror locally
    setScheme?.(value);
    setTheme(value);
  };

  /* ---------- Small UI pieces ---------- */
  const SettingsRow = ({
    title,
    value,
    onPress,
  }: {
    title: string;
    value?: string;
    onPress?: () => void;
  }) => (
    <TouchableOpacity style={styles.row} activeOpacity={0.75} onPress={onPress}>
      <Text style={[styles.rowTitle, { color: dark ? COLORS.white : '#0F0F0F' }]}>{title}</Text>
      <View style={styles.rowRight}>
        {value ? <Text style={[styles.rowValue, { color: dark ? COLORS.greyscale500 : COLORS.grayscale700 }]}>{value}</Text> : null}
        <Feather name="chevron-right" size={20} color="#B8B8B8" />
      </View>
    </TouchableOpacity>
  );

  const OptionRow = ({
    label,
    selected,
    onPress,
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.optionRow} activeOpacity={0.8} onPress={onPress}>
      <View style={[styles.radioOuter, { borderColor: COLORS.primary }]}>
        {selected ? <View style={[styles.radioInner, { backgroundColor: COLORS.primary }]} /> : null}
      </View>
      <Text style={[styles.optionLabel, { color: dark ? COLORS.white : '#0F0F0F' }]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar hidden />
        <Header title="App Appearance" />

        {/* Rows */}
        <View style={styles.list}>
          <SettingsRow
            title="Theme"
            value={themeLabel}
            onPress={() => {
              setPending(theme); // reset pending to current whenever opening
              setSheetOpen(true);
            }}
          />
          <SettingsRow
            title="App Language"
            value="English (US)"
            onPress={() => {
              navigation.navigate('settingsapplanguage')
            }}
          />
        </View>

        {/* Bottom Sheet: Choose Theme */}
        <Modal
          visible={sheetOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setSheetOpen(false)}
        >
          <Pressable style={styles.overlay} onPress={() => setSheetOpen(false)} />
          <View style={[styles.sheet, { backgroundColor: dark ? COLORS.dark2 : COLORS.white }]}>
            <View style={styles.sheetHandle} />
            <Text style={[styles.sheetTitle, { color: dark ? COLORS.white : '#111' }]}>
              Choose Theme
            </Text>

            <View style={styles.divider} />

            <OptionRow
              label="System Default"
              selected={pending === 'system'}
              onPress={() => setPending('system')}
            />
            <OptionRow
              label="Light"
              selected={pending === 'light'}
              onPress={() => setPending('light')}
            />
            <OptionRow
              label="Dark"
              selected={pending === 'dark'}
              onPress={() => setPending('dark')}
            />
            <View style={styles.divider} />
            <View style={styles.actions}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.btnGhost, {
                  backgroundColor: dark ? COLORS.dark3 : COLORS.tansparentPrimary,
                  borderColor: dark ? COLORS.dark3 : COLORS.tansparentPrimary
                }]}
                onPress={() => setSheetOpen(false)}
              >
                <Text style={[styles.btnGhostText, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.9}
                style={[styles.btnPrimary, { backgroundColor: COLORS.primary }]}
                onPress={() => {
                  applyTheme(pending);
                  setSheetOpen(false);
                }}>
                <Text style={styles.btnPrimaryText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

/* ---------- Styles ---------- */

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
    marginTop: 12,
  },
  row: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EFEFEF',
  },
  rowTitle: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'bold',
    color: '#0F0F0F',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowValue: {
    fontSize: 14,
    color: COLORS.grayscale700,
    fontFamily: 'regular',
  },
  /* Modal / Bottom Sheet */
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E6E6E6',
    marginBottom: 8,
  },
  sheetTitle: {
    fontSize: 18,
    fontFamily: 'bold',
    textAlign: 'center',
    marginVertical: 8,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#EFEFEF',
    marginVertical: 12,
  },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  optionLabel: {
    fontSize: 16,
    color: '#0F0F0F',
    fontFamily: 'regular',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 6,
  },
  btnGhost: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnGhostText: {
    fontSize: 16,
    fontFamily: 'bold',
  },
  btnPrimary: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryText: {
    color: COLORS.greyscale900,
    fontSize: 16,
    fontFamily: 'bold',
  },
});

export default SettingsAppearance;