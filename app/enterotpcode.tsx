import { useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { OtpInput } from "react-native-otp-entry";
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import Header from '../components/Header';
import { COLORS, SIZES } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

type Nav = {
    navigate: (value: string) => void
}

// Enter OTP Code
const EnterOTPCode = () => {
    const { colors, dark } = useTheme();
    const { navigate } = useNavigation<Nav>();
    const [time, setTime] = useState(50);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
        }, 1000);

        return () => {
            clearInterval(intervalId);
        };
    }, []);
    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <Header title="" />
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.titleWrap}>
                        <Text style={[styles.headerTitle, { color: dark ? COLORS.white : "#212121" }]}>Enter OTP Code 🔐 </Text>
                        <Text style={[styles.headerSubtitle, { color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>Please check your email inbox for a message from Loyalify.
                            Enter the one-time verification code below.</Text>
                    </View>
                    <OtpInput
                        numberOfDigits={4}
                        onTextChange={(text) => console.log(text)}
                        focusColor={COLORS.primary}
                        focusStickBlinkingDuration={500}
                        onFilled={(text) => console.log(`OTP is ${text}`)}
                        theme={{
                            pinCodeContainerStyle: {
                                backgroundColor: dark ? COLORS.dark2 : COLORS.secondaryWhite,
                                borderColor: dark ? COLORS.gray : COLORS.secondaryWhite,
                                borderWidth: .4,
                                borderRadius: 10,
                                height: 58,
                                width: 58,
                            },
                            pinCodeTextStyle: {
                                color: dark ? COLORS.white : COLORS.black,
                            }
                        }}
                    />
                    <View style={styles.codeContainer}>
                        <Text style={[styles.code, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>You can resend the code in</Text>
                        <Text style={styles.time}>{`  ${time} `}</Text>
                        <Text style={[styles.code, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>seconds</Text>
                    </View>
                    <TouchableOpacity>
                        <Text style={styles.codeTitle}>Resend Code</Text>
                    </TouchableOpacity>
                </ScrollView>
                <View style={[styles.bottomContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
                    <Button
                        title="Verify"
                        onPress={() => navigate("createnewpassword")}
                        style={styles.button}
                        textColor={COLORS.black3}
                    />
                </View>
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
        padding: 16,
        backgroundColor: COLORS.white
    },
    headerTitle: {
        fontSize: 30,
        fontFamily: "bold",
        color: "#212121",
        marginBottom: 6
    },
    headerSubtitle: {
        fontSize: 16,
        fontFamily: "regular",
        color: COLORS.grayscale700
    },
    titleWrap: {
        marginVertical: 22
    },
    inputTitle: {
        fontSize: 18,
        fontFamily: "semiBold",
        color: COLORS.greyscale900,
        marginBottom: 6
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
    codeContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 24,
        justifyContent: "center"
    },
    code: {
        fontSize: 18,
        fontFamily: "medium",
        color: COLORS.greyscale900,
        textAlign: "center"
    },
    time: {
        fontFamily: "medium",
        fontSize: 18,
        color: COLORS.primary
    },
    codeTitle: {
        fontSize: 16,
        fontFamily: "medium",
        color: COLORS.greyscale900,
        textAlign: "center"
    }
});

export default EnterOTPCode