import Button from '@/components/Button';
import { COLORS, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { OtpInput } from "react-native-otp-entry";
import { SafeAreaView } from 'react-native-safe-area-context';

const SetPINCode = () => {
    const { colors, dark } = useTheme();
    const nav = useNavigation<any>();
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
                 <View style={styles.topBar}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => (nav.canGoBack() ? nav.goBack() : null)}
                        activeOpacity={0.7}>
                        <Feather name="arrow-left" size={22} color={dark ? COLORS.white : COLORS.greyscale900} />
                    </TouchableOpacity>
                    {/* Spacer to balance the back button */}
                    <View style={{ width: 22 }} />
                </View>
                {/* Title */}
                <View style={styles.header}>
                    <Text style={[styles.title, { 
                        color: dark ? COLORS.white : "#0A0A0A",
                    }]}>Set your PIN code 🔐</Text>
                </View>
                <Text style={[styles.subtitle, { 
                     color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>
                    Add a PIN to make your account more secure. You may be asked for a PIN when making a transaction.
                </Text>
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
                                marginTop: 22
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
            </View>
              <View style={[styles.bottomContainer, {
                    backgroundColor: dark ? COLORS.dark1 : COLORS.white
                }]}>
                    <Button
                        title="Verify"
                        onPress={() => nav.navigate("signupsuccessful")}
                        style={styles.button}
                        textColor={COLORS.green2}
                    />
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
     topBar: {
        flexDirection: "row",
        alignItems: "center",
        paddingTop: 6,
    },
    backButton: {
        height: 36,
        width: 36,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 18,
    },
    progressTrack: {
        flex: 1,
        height: 8,
        marginHorizontal: 12,
        borderRadius: 8,
        backgroundColor: "#E5E7EB",
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#8BE37A", // soft green
        borderRadius: 8,
    },
    header: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: 18,
    },
    title: {
        flex: 1,
        fontSize: 28,
        lineHeight: 34,
        fontFamily: "bold",
        color: "#0A0A0A",
    },
    subtitle: {
        color: COLORS.grayscale700,
        fontSize: 15,
        marginTop: 10,
        fontFamily: "regular"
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
})

export default SetPINCode