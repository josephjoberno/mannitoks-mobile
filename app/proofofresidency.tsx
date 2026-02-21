import Button from '@/components/Button';
import { COLORS, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
    /** Progress value between 0 and 1 for the step indicator */
    progress?: number;
};

type MethodKey = "nid" | "passport" | "driver";

type Method = {
    key: MethodKey;
    title: string;
    icon: React.ReactNode;
};

const iconColor = "#0D4D1D";
const iconBg = "#F1F6F1";

const METHODS: Method[] = [
    {
        key: "nid",
        title: "National Identity Card",
        icon: (
            <MaterialCommunityIcons
                name="card-account-details-outline"
                size={22}
                color={iconColor}
            />
        ),
    },
    {
        key: "passport",
        title: "Passport",
        icon: <MaterialCommunityIcons name="passport" size={22} color={iconColor} />,
    },
    {
        key: "driver",
        title: "Driver License",
        icon: (
            <MaterialCommunityIcons
                name="card-account-details"
                size={22}
                color={iconColor}
            />
        ),
    },
];

const ProofOfResidency: React.FC<Props> = ({ progress = 0.75 }) => {
    const nav = useNavigation<any>();
    const { colors, dark } = useTheme();

    const [selected, setSelected] = useState<MethodKey | null>("nid");

    const selectedMethod = useMemo(
        () => METHODS.find((m) => m.key === selected) || null,
        [selected]
    );

    const _handleContinue = () => {
        if (!selectedMethod) return;
        // navigation.navigate("UploadDocument", { method: selectedMethod.key });
    };

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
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
                    }]}>Proof of residency 🪪</Text>
                </View>
                <Text style={[styles.subtitle, {
                    color: dark ? COLORS.grayscale400 : COLORS.grayscale700,
                }]}>
                    Choose a verification method. You will be asked for photo proof of residence in the next step.
                </Text>
                {/* Options */}
                <View style={styles.list}>
                    {METHODS.map((m) => {
                        const isSelected = selected === m.key;
                        return (
                            <TouchableOpacity
                                key={m.key}
                                activeOpacity={0.85}
                                style={[styles.cell, isSelected && styles.cellSelected, {
                                    backgroundColor: dark ? COLORS.dark2 : "#FFFFFF",
                                    borderColor: dark ? COLORS.grayscale700 : "#E5E7EB",
                                }]}
                                onPress={() => setSelected(m.key)}
                            >
                                <View style={styles.leadingIcon}>{m.icon}</View>

                                <Text style={[styles.cellTitle, {
                                    color: dark ? COLORS.white : "#0A0A0A",
                                }]}>{m.title}</Text>
                                <View style={{ flex: 1 }} />
                                {isSelected ? (
                                    <Ionicons name="checkmark" size={18} color={dark ? COLORS.white : "#0A0A0A"} />
                                ) : null}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
            <View style={[styles.bottomContainer, {
                backgroundColor: dark ? COLORS.dark1 : COLORS.white
            }]}>
                <Button
                    title="Continue"
                    onPress={() => nav.navigate("photoidcard")}
                    style={styles.button}
                    textColor={COLORS.black3}
                />
            </View>
        </SafeAreaView>
    )
};

const styles = StyleSheet.create({
    safe: {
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
    list: {
        paddingHorizontal: 16,
        marginTop: 20,
    },
    cell: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "#E5E7EB",
        paddingHorizontal: 14,
        paddingVertical: 14,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 6,
        shadowOffset: {
            width: 0,
            height: 3
        },
        elevation: 1,
    },
    cellSelected: {
        borderColor: "#0A0A0A",
        borderWidth: 1,
    },
    leadingIcon: {
        height: 36,
        width: 44,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: iconBg,
        marginRight: 12,
    },
    cellTitle: {
        fontSize: 16,
        fontFamily: "bold",
        color: "#0A0A0A",
    },
    bottomContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        paddingVertical: 16,
        backgroundColor: COLORS.white
    },
    button: {
        width: SIZES.width - 32,
        backgroundColor: COLORS.primary,
        marginHorizontal: 16,
        marginVertical: 16
    }
})

export default ProofOfResidency