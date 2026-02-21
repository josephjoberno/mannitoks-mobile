import { COLORS, icons, illustrations, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
    /** Progress value between 0 and 1 for the step indicator */
    progress?: number;
};

const SelfieWithIdCardWalkthrough: React.FC<Props> = ({ progress = 0.9 }) => {
    const nav = useNavigation<any>();
    const { colors, dark } = useTheme();

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View>
                <StatusBar barStyle="dark-content" />
                {/* Top bar */}
                <View style={styles.topBar}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => (nav.canGoBack() ? nav.goBack() : null)}
                        activeOpacity={0.7}
                    >
                        <Feather name="arrow-left" size={22} color={dark ? COLORS.white : COLORS.greyscale900} />
                    </TouchableOpacity>

                    <View style={[styles.progressTrack, {
                        backgroundColor: dark ? COLORS.dark3 : "#E5E7EB"
                    }]}>
                        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                    </View>

                    {/* Spacer to balance the back button */}
                    <View style={{ width: 22 }} />
                </View>
                {/* Title */}
                <View style={styles.header}>
                    <Text style={[styles.title, {
                        color: dark ? COLORS.white : "#0A0A0A",
                    }]}>But wait, you gotta take a selfie with ID card 🤳</Text>
                </View>
                <Text style={[styles.subtitle, {
                    color: dark ? COLORS.grayscale400 : COLORS.grayscale700
                }]}>
                    Make sure your face is clearly visible. Hold your ID card with a selfie.
                </Text>
                <View style={styles.cardView}>
                    <Image
                        source={illustrations.person}
                        resizeMode='contain'
                        style={styles.personCard}
                    />
                </View>
            </View>
            <View style={styles.bottomContainer}>
                <TouchableOpacity
                    onPress={() => nav.navigate("selfiewithidcard")}
                    style={styles.btn}>
                    <Image source={icons.camera2} resizeMode='contain' style={styles.icon} />
                    <Text style={styles.btnText}>Take a Selfie</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
};

const styles = StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    topBar: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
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
        paddingHorizontal: 20,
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
        paddingHorizontal: 20,
        fontFamily: "regular"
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
    btn: {
        width: SIZES.width - 32,
        height: 52,
        borderRadius: 32,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLORS.primary,
        flexDirection: "row"
    },
    btnText: {
        fontSize: 16,
        fontFamily: "bold",
        color: COLORS.greyscale900
    },
    icon: {
        width: 20,
        height: 20,
        tintColor: COLORS.greyscale900,
        marginHorizontal: 10
    },
    cardView: {
        alignItems: "center"
    },
    personCard: {
        width: 340,
        height: 340
    }
})

export default SelfieWithIdCardWalkthrough