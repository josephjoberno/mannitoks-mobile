import { useTheme } from "@/theme/ThemeProvider";
import { Tabs } from "expo-router";
import { Image, Platform, Text, View } from "react-native";
import { COLORS, icons, SIZES } from "../../constants";

const TabLayout = () => {
  const { dark } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: Platform.OS !== 'ios',
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          right: 0,
          left: 0,
          elevation: 0,
          height: Platform.OS === 'ios' ? 90 : 60,
          backgroundColor: dark ? COLORS.dark1 : COLORS.white,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "",
          tabBarIcon: ({ focused }: { focused: boolean }) => {
            return (
              <View style={{
                alignItems: "center",
                paddingTop: 16,
                width: SIZES.width/5
              }}>
                <Image
                  source={focused ? icons.home4 : icons.home4Outline}
                  resizeMode="contain"
                  style={{
                    width: 24,
                    height: 24,
                    tintColor: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                  }}
                />
                <Text style={{
                  fontSize: 12,
                  fontFamily: "medium",
                  color: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                }}>Home</Text>
              </View>
            )
          },
        }}
      />
      <Tabs.Screen
        name="contacts"
        options={{
          title: "",
          tabBarIcon: ({ focused }: { focused: boolean }) => {
            return (
              <View style={{
                alignItems: "center",
                paddingTop: 16,
                width: SIZES.width/5
              }}>
                <Image
                  source={focused ? icons.userGroup : icons.userGroupOutline}
                  resizeMode="contain"
                  style={{
                    width: 24,
                    height: 24,
                    tintColor: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                  }}
                />
                <Text style={{
                 fontSize: 12,
                  fontFamily: "medium",
                  color: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                }}>Contacts</Text>
              </View>
            )
          },
        }}
      />
      <Tabs.Screen
        name="scanqrcode"
        options={{
          title: "",
          tabBarIcon: ({ focused: _focused }: { focused: boolean }) => {
            return (
              <View style={{
                alignItems: "center",
                width: 48,
                height: 48,
                justifyContent: "center",
                borderRadius: 999,
                backgroundColor: COLORS.primary,
                marginTop: 22
              }}>
                <Image
                  source={icons.scan3}
                  resizeMode="contain"
                  style={{
                    width: 24,
                    height: 24,
                    tintColor: COLORS.greyscale900
                  }}
                />
              </View>
            )
          },
        }}
      />
      <Tabs.Screen
        name="insights"
        options={{
          title: "",
          tabBarIcon: ({ focused }: { focused: boolean }) => {
            return (
              <View style={{
                alignItems: "center",
                paddingTop: 16,
                width: SIZES.width/5
              }}>
                <Image
                  source={focused ? icons.activity : icons.activityOutline}
                  resizeMode="contain"
                  style={{
                    width: 24,
                    height: 24,
                    tintColor: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                  }}
                />
                <Text style={{
                  fontSize: 12,
                  fontFamily: "medium",
                  color: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                }}>Insights</Text>
              </View>
            )
          },
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          title: "",
          tabBarIcon: ({ focused }: { focused: boolean }) => {
            return (
              <View style={{
                alignItems: "center",
                paddingTop: 16,
                width: SIZES.width/5
              }}>
                <Image
                  source={focused ? icons.user3 : icons.user3Outline}
                  resizeMode="contain"
                  style={{
                    width: 24,
                    height: 24,
                    tintColor: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                  }}
                />
                <Text style={{
                 fontSize: 12,
                  fontFamily: "medium",
                  color: focused ? dark ? COLORS.primary : COLORS.greyscale900 : dark ? COLORS.gray3 : COLORS.gray3,
                }}>Account</Text>
              </View>
            )
          },
        }}
      />
    </Tabs>
  )
}

export default TabLayout