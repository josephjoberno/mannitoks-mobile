import Button from '@/components/Button';
import SettingsItem from '@/components/SettingsItem';
import { COLORS, icons, images, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { launchImagePicker } from '@/utils/ImagePickerHelper';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Image, StyleSheet, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import QRCodeStyled from 'react-native-qrcode-styled';
import RBSheet from "react-native-raw-bottom-sheet";
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';

const AccountScreen = () => {
  const { dark, colors, setScheme } = useTheme();
  const navigation = useNavigation<NavigationProp<any>>();
  const refRBSheet = useRef<any>(null);
  const qrRefRBSheet = useRef<any>(null);
  const router = useRouter()

  const renderHeader = () => {
    return (
      <View style={[styles.headerContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
        <TouchableWithoutFeedback>
          <Image source={images.logo2} resizeMode='contain' style={[styles.logoIcon, {
            tintColor: dark ? COLORS.white : COLORS.greyscale900
          }]} />
        </TouchableWithoutFeedback>
        <Text style={[styles.headerTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Account</Text>
        <TouchableOpacity>
          <Text>{"        "}</Text>
        </TouchableOpacity>
      </View>
    )
  }
  /**
   * Render User Profile
   */
  const RenderProfile = () => {
    const [image, setImage] = useState(images.user3)

    const pickImage = async () => {
      try {
        const tempUri = await launchImagePicker()

        if (!tempUri) return

        // Set the image
        setImage({ uri: tempUri })
      } catch (error) { }
    };

    return (
      <View style={styles.profileContainer}>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity onPress={pickImage}>
            <Image
              source={image}
              resizeMode='cover'
              style={styles.avatar}
            />
          </TouchableOpacity>
          <View style={{ marginLeft: 22 }}>
            <Text style={[styles.title, { color: dark ? COLORS.secondaryWhite : COLORS.greyscale900 }]}>Andrew Ainsley</Text>
            <Text style={[styles.subtitle, { color: dark ? COLORS.secondaryWhite : COLORS.greyscale900 }]}>andrew.ainsley@gmail.com</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => qrRefRBSheet.current.open()}>
          <Image
            source={icons.qrCode}
            resizeMode='contain'
            style={[styles.qrcodeIcon, {
              tintColor: dark ? COLORS.white : COLORS.greyscale900
            }]}
          />
        </TouchableOpacity>
      </View>
    )
  }

  const RenderSettings = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleDarkMode = () => {
      setIsDarkMode((prev) => !prev);
      dark ? setScheme('light') : setScheme('dark')
    };

    return (
      <View style={[styles.settingsContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
        <SettingsItem
          icon={icons.settingsCard}
          name="Payment Methods"
          onPress={() => navigation.navigate("settingspaymentmethods")}
        />
        <SettingsItem
          icon={icons.settingsProfile}
          name="Edit Profile"
          onPress={() => navigation.navigate("settingsmyprofile")}
        />
        <SettingsItem
          icon={icons.settingsNotification}
          name="Notifications"
          onPress={() => navigation.navigate("settingsnotifications")}
        />
        <SettingsItem
          icon={icons.settingsShield}
          name="Account & Security"
          onPress={() => navigation.navigate("settingsaccountsecurity")}
        />
        <TouchableOpacity
          onPress={() => navigation.navigate("settingsapplanguage")}
          style={styles.settingsItemContainer}>
          <View style={styles.leftContainer}>
            <Image
              source={icons.more}
              resizeMode='contain'
              style={[styles.settingsIcon, {
                tintColor: dark ? COLORS.white : COLORS.greyscale900
              }]}
            />
            <Text style={[styles.settingsName, {
              color: dark ? COLORS.white : COLORS.greyscale900
            }]}>Language & Region</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={[styles.rightLanguage, {
              color: dark ? COLORS.white : COLORS.greyscale900
            }]}>English (US)</Text>
            <Image
              source={icons.arrowRight}
              resizeMode='contain'
              style={[styles.settingsArrowRight, {
                tintColor: dark ? COLORS.white : COLORS.greyscale900
              }]}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.settingsItemContainer}>
          <View style={styles.leftContainer}>
            <Image
              source={icons.show}
              resizeMode='contain'
              style={[styles.settingsIcon, {
                tintColor: dark ? COLORS.white : COLORS.greyscale900
              }]}
            />
            <Text style={[styles.settingsName, {
              color: dark ? COLORS.white : COLORS.greyscale900
            }]}>Dark Mode</Text>
          </View>
          <View style={styles.rightContainer}>
            <Switch
              value={isDarkMode}
              onValueChange={toggleDarkMode}
              thumbColor={isDarkMode ? '#fff' : COLORS.white}
              trackColor={{ false: '#EEEEEE', true: COLORS.primary }}
              ios_backgroundColor={COLORS.white}
              style={styles.switch}
            />
          </View>
        </TouchableOpacity>
        <SettingsItem
          icon={icons.settingsSwap}
          name="Linked Accounts"
          onPress={() => navigation.navigate("settingslinkedaccounts")}
        />
        <SettingsItem
          icon={icons.settingsShow}
          name="App Appearance"
          onPress={() => navigation.navigate("settingsappappearence")}
        />
        <SettingsItem
          icon={icons.settingsActivity}
          name="Data & Analytics"
          onPress={() => navigation.navigate("settingsdataanalytics")}
        />
        <SettingsItem
          icon={icons.settingsPaper}
          name="Help & Support"
          onPress={() => navigation.navigate("settingshelpsupport")}
        />
        <TouchableOpacity
          onPress={() => refRBSheet.current.open()}
          style={styles.logoutContainer}>
          <View style={styles.logoutLeftContainer}>
            <Image
              source={icons.settingsLogout}
              resizeMode='contain'
              style={[styles.logoutIcon, {
                tintColor: "red"
              }]}
            />
            <Text style={[styles.logoutName, {
              color: "red"
            }]}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {renderHeader()}
        <ScrollView showsVerticalScrollIndicator={false}>
          {RenderProfile()}
          {RenderSettings()}
        </ScrollView>
      </View>
      <RBSheet
        ref={refRBSheet}
        closeOnPressMask={true}
        height={240}
        customStyles={{
          wrapper: {
            backgroundColor: "rgba(0,0,0,0.5)",
          },
          draggableIcon: {
            backgroundColor: dark ? COLORS.gray2 : COLORS.grayscale200,
            height: 4
          },
          container: {
            borderTopRightRadius: 32,
            borderTopLeftRadius: 32,
            height: 240,
            backgroundColor: dark ? COLORS.dark2 : COLORS.white
          }
        }}
      >
        <Text style={styles.bottomTitle}>Logout</Text>
        <View style={[styles.separateLine, {
          backgroundColor: dark ? COLORS.greyScale800 : COLORS.grayscale200,
        }]} />
        <Text style={[styles.bottomSubtitle, {
          color: dark ? COLORS.white : COLORS.black
        }]}>Are you sure you want to log out?</Text>
        <View style={styles.bottomContainer}>
          <Button
            title="Cancel"
            style={{
              width: (SIZES.width - 32) / 2 - 8,
              backgroundColor: dark ? COLORS.dark3 : COLORS.tansparentPrimary,
              borderRadius: 32,
              borderColor: dark ? COLORS.dark3 : COLORS.tansparentPrimary
            }}
            textColor={dark  ? COLORS.white : COLORS.greyscale900}
            onPress={() => refRBSheet.current.close()}
          />
          <Button
            title="Yes, Logout"
            style={styles.logoutButton}
            textColor={COLORS.greyscale900}
            onPress={() => {
              refRBSheet.current?.close();
              router.dismissAll();   // clears stacks/modals
              router.replace("/");   // go to root index (app/index.tsx)
            }}
          />
        </View>
      </RBSheet>
      <RBSheet
        ref={qrRefRBSheet}
        closeOnPressMask={true}
        height={240}
        customStyles={{
          wrapper: {
            backgroundColor: "rgba(0,0,0,0.5)",
          },
          draggableIcon: {
            backgroundColor: dark ? COLORS.gray2 : COLORS.grayscale200,
            height: 4
          },
          container: {
            borderTopRightRadius: 32,
            borderTopLeftRadius: 32,
            height: 540,
            backgroundColor: dark ? COLORS.dark2 : COLORS.white,
            alignItems: 'center',
          }
        }}
      >
        <Text style={[styles.bottomQRTitle, { 
          color: dark ? COLORS.white : COLORS.greyscale900
        }]}>My QR Code</Text>

        <View style={styles.qrContainer}>
          <QRCodeStyled
            data={'Simple QR Code'}
            style={{ backgroundColor: 'white' }}
            padding={20}
            size={SIZES.width - 80}
          />
        </View>
        <TouchableOpacity style={styles.shareButton}>
          <Image
            source={icons.share2}
            resizeMode='contain'
            style={styles.shareIcon}
          />
          <Text style={styles.shareText}>Share My QR Code</Text>
        </TouchableOpacity>
      </RBSheet>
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
    padding: 16,
    marginBottom: 32
  },
  headerContainer: {
    width: SIZES.width,
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingBottom: 12
  },
  logoIcon: {
    height: 28,
    width: 28,
    tintColor: COLORS.greyscale900
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "bold",
    color: COLORS.greyscale900
  },
  qrCode: {
    height: 28,
    width: 28,
    tintColor: COLORS.greyscale900
  },
  profileContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomColor: COLORS.grayscale400,
    borderBottomWidth: .4,
    paddingBottom: 20
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 999
  },
  picContainer: {
    width: 20,
    height: 20,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    position: "absolute",
    right: -6,
    bottom: 12
  },
  title: {
    fontSize: 18,
    fontFamily: "bold",
    color: COLORS.greyscale900,
    marginTop: 12
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.greyscale900,
    fontFamily: "medium",
    marginTop: 4
  },
  qrcodeIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.greyscale900
  },
  logoutContainer: {
    width: SIZES.width - 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12
  },
  logoutLeftContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoutIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.greyscale900
  },
  logoutName: {
    fontSize: 18,
    fontFamily: "semiBold",
    color: COLORS.greyscale900,
    marginLeft: 12
  },
  settingsContainer: {
    backgroundColor: COLORS.white,
    width: SIZES.width - 32,
    borderRadius: 12,
  },
  settingsItemContainer: {
    width: SIZES.width - 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12
  },
  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingsIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.greyscale900
  },
  settingsName: {
    fontSize: 18,
    fontFamily: "semiBold",
    color: COLORS.greyscale900,
    marginLeft: 12
  },
  settingsArrowRight: {
    width: 24,
    height: 24,
    tintColor: COLORS.greyscale900
  },
  rightContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  rightLanguage: {
    fontSize: 18,
    fontFamily: "semiBold",
    color: COLORS.greyscale900,
    marginRight: 8
  },
  switch: {
    marginLeft: 8,
    transform: [{ scaleX: .8 }, { scaleY: .8 }], // Adjust the size of the switch
  },
  bottomTitle: {
    fontSize: 24,
    fontFamily: "semiBold",
    color: "red",
    textAlign: "center",
    marginTop: 12
  },
  bottomSubtitle: {
    fontSize: 20,
    fontFamily: "semiBold",
    color: COLORS.greyscale900,
    textAlign: "center",
    marginVertical: 28
  },
  separateLine: {
    width: SIZES.width,
    height: 1,
    backgroundColor: COLORS.grayscale200,
    marginTop: 12
  },
  bottomQRTitle: {
    fontSize: 24,
    fontFamily: "bold",
    color: COLORS.greyscale900,
    textAlign: "center",
    marginTop: 12
  },
  qrContainer: {
    width: SIZES.width - 32,
    height: SIZES.width - 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: COLORS.grayscale200,
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 24,
    alignSelf: 'center'
  },
  shareButton: {
    width: SIZES.width - 32,
    height: 58,
    backgroundColor: COLORS.primary,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    flexDirection: 'row'
  },
  shareText: {
    fontSize: 16,
    fontFamily: "bold",
    color: COLORS.greyscale900,
  },
  shareIcon: {
    height: 20,
    width: 20,
    tintColor: COLORS.greyscale900,
    marginRight: 16
  },
  bottomContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12,
    paddingHorizontal: 16
  },
  cancelButton: {
    width: (SIZES.width - 32) / 2 - 8,
    backgroundColor: COLORS.tansparentPrimary,
    borderRadius: 32
  },
  logoutButton: {
    width: (SIZES.width - 32) / 2 - 8,
    backgroundColor: COLORS.primary,
    borderRadius: 32
  },
})

export default AccountScreen