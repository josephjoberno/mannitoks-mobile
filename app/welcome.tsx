import Button from '@/components/Button';
import { COLORS, illustrations, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = () => {
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.viewContainer}>
                    <Image
                        source={illustrations.logo}
                        resizeMode='contain'
                        style={styles.logoIcon}
                    />
                    <Text style={[styles.title, {
                        color: dark ? COLORS.white : COLORS.black3
                    }]}>Let&apos;s Get Started!</Text>
                    <Text style={[styles.subtitle, {
                        color: dark ? COLORS.grayscale200 : COLORS.grayscale700,
                    }]}>With Mannitoks, sending and receiving money is easier than ever before.</Text>
                </View>
            </View>
            <View style={styles.bottomContainer}>
                <Button
                    title="Sign up"
                    onPress={() => navigation.navigate("signup")}
                    style={{
                        width: (SIZES.width - 32) / 2 - 8,
                        borderRadius: 32,
                        borderColor: COLORS.primary,
                        borderWidth: 1,
                        backgroundColor: "transparent"
                    }}
                    textColor={dark ? COLORS.white : COLORS.black3}
                />
                <Button
                    title="Sign in"
                    onPress={() => navigation.navigate("login")}
                    style={styles.signinBtn}
                    textColor={COLORS.black3}
                />
            </View>
        </SafeAreaView>
    )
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
        alignItems: "center",
        justifyContent: "center",
    },
    logoIcon: {
        height: 140,
        width: 140,
        marginBottom: 24,
    },
    title: {
        fontSize: 40,
        fontFamily: "bold",
        color: COLORS.black3,
        textAlign: "center",
        marginVertical: 16
    },
    subtitle: {
        fontSize: 16,
        fontFamily: "regular",
        color: COLORS.grayscale700,
        textAlign: "center",
        marginTop: 12,
    },
    viewContainer: {
        alignItems: "center",
        marginBottom: 84
    },
    bottomContainer: {
        position: "absolute",
        flexDirection: "row",
        justifyContent: "space-between",
        bottom: 0,
        left: 0,
        marginVertical: 32,
        marginHorizontal: 16,
        width: SIZES.width - 32,
    },
    signupBtn: {
        width: (SIZES.width - 32) / 2 - 8,
        borderRadius: 32,
        borderColor: COLORS.primary,
        borderWidth: 1
    },
    signinBtn: {
        width: (SIZES.width - 32) / 2 - 8,
        borderRadius: 32,
        borderColor: COLORS.primary,
        borderWidth: 1,
        backgroundColor: COLORS.primary,
    }
})

export default WelcomeScreen