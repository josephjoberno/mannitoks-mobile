import HelpCenterItem from '@/components/HelpCenterItem';
import { COLORS, icons } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Settings  Contact Support Screen
const SettingsContactSupport = () => {
  const { dark } = useTheme();
  /**
   * Render Header
   */
  const RenderHeader = () => {
    const navigation = useNavigation<NavigationProp<any>>();
    return (
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}>
            <Image
              source={icons.back}
              resizeMode='contain'
              style={[styles.backIcon, {
                tintColor: dark ? COLORS.white : COLORS.greyscale900
              }]} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.headerTitle, {
          color: dark ? COLORS.white : COLORS.greyscale900
        }]}>Contact Support</Text>
        <TouchableOpacity>
          <Text>{"    "}</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: dark ? COLORS.dark1 : COLORS.tertiaryWhite }]}>
      <View style={[styles.container, { backgroundColor: dark ? COLORS.dark1 : COLORS.tertiaryWhite }]}>
        {RenderHeader()}
        <ScrollView
          contentContainerStyle={{ marginVertical: 24 }}
          showsVerticalScrollIndicator={false}>
          <HelpCenterItem
            icon={icons.headset}
            title="Customer Service"
            onPress={() => { }}
          />
          <HelpCenterItem
            icon={icons.whatsapp}
            title="Whatsapp"
            onPress={() => console.log('Whatsapp')}
          />
          <HelpCenterItem
            icon={icons.world}
            title="Website"
            onPress={() => console.log('Website')}
          />
          <HelpCenterItem
            icon={icons.facebook2}
            title="Facebook"
            onPress={() => console.log('Facebook')}
          />
          <HelpCenterItem
            icon={icons.x2}
            title="X"
            onPress={() => console.log("Twitter")}
          />
          <HelpCenterItem
            icon={icons.instagram}
            title="Instagram"
            onPress={() => console.log("Instagram")}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  )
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
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center"
  },
  backIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.black,
    marginRight: 16
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "bold",
    color: COLORS.black
  },
  moreIcon: {
    width: 24,
    height: 24,
    tintColor: COLORS.black
  },
})

export default SettingsContactSupport