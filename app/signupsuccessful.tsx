import Button from '@/components/Button';
import { COLORS, illustrations, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Nav = {
    navigate: (value: string) => void
}

const SignupSuccessful = () => {
    const { colors, dark } = useTheme();
    const { navigate } = useNavigation<Nav>();

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <Image source={dark ? illustrations.successDark : illustrations.success} resizeMode='contain' style={styles.phoneIcon} />
                <Text style={[styles.title, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>You&apos;re All Set!</Text>
                <Text style={[styles.subtitle, { color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>Your account is ready. Let&apos;s start for your better financial experience.</Text>
                <View style={[styles.bottomContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
                    <Button
                        title="Go To My Account"
                        onPress={() => navigate("login")}
                        style={styles.button}
                        textColor={COLORS.green2}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: COLORS.white,
        alignItems: "center",
        justifyContent: "center"
    },
    button: {
        marginVertical: 6,
        width: SIZES.width - 32,
        borderRadius: 30,
        backgroundColor: COLORS.primary
    },
    bottomContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        bottom: 0,
        right: 0,
        left: 0,
        backgroundColor: COLORS.white,
        height: 100,
    },
    title: {
        fontSize: 30,
        fontFamily: "bold",
        color: COLORS.greyscale900,
    },
    subtitle: {
        fontSize: 16,
        fontFamily: "regular",
        color: COLORS.grayscale700,
        marginTop: 8,
        textAlign: "center",
        marginBottom: 48
    },
    phoneIcon: {
        height: 80,
        width: 80,
        marginBottom: 20,
    }
})

export default SignupSuccessful