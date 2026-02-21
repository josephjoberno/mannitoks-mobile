import Button from '@/components/Button';
import { COLORS, illustrations, SIZES } from '@/constants';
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

const ProofOfResidencyFinal: React.FC<Props> = ({ progress = 0.85 }) => {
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

                    <View style={[styles.progressTrack, { backgroundColor: dark ? COLORS.dark3 : "#E5E7EB" }]}>
                        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                    </View>

                    {/* Spacer to balance the back button */}
                    <View style={{ width: 22 }} />
                </View>

                {/* Title */}
                <View style={styles.header}>
                    <Text style={[styles.title, {
                        color: dark ? COLORS.white : "#0A0A0A",
                    }]}>Proof of residency 🪪</Text>
                </View>
                <Text style={[styles.subtitle, {
                    color: dark ? COLORS.grayscale400 : COLORS.grayscale700,
                }]}>
                    Retake the photo or &quot;Continue&quot; if you are sure.
                </Text>
                <View style={styles.cardView}>
                    <Image
                        source={illustrations.identityCard}
                        resizeMode='contain'
                        style={styles.identityCard}
                    />
                </View>
            </View>
            <View style={styles.bottomContainer}>
                <Button
                    title="Retake"
                    onPress={() => nav.navigate("proofofresidency")}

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
                    title="Continue"
                    onPress={() => nav.navigate("selfiewithidcardwalkthrough")}
                    style={styles.continueBtn}
                    textColor={COLORS.black3}
                />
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
    retakeBtn: {
        width: (SIZES.width - 32) / 2 - 8,
        borderRadius: 32,
        borderColor: COLORS.primary,
        borderWidth: 1
    },
    continueBtn: {
        width: (SIZES.width - 32) / 2 - 8,
        borderRadius: 32,
        borderColor: COLORS.primary,
        borderWidth: 1,
        backgroundColor: COLORS.primary,
    },
    identityCard: {
        height: 240,
        width: SIZES.width - 32
    },
    cardView: {
        alignItems: "center",
        marginVertical: 24
    }
})

export default ProofOfResidencyFinal