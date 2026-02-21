import Button from '@/components/Button';
import { COLORS, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { FlatList, ListRenderItemInfo, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
    progress?: number;
};

type Country = {
    code: string;
    name: string;
    flag: string;
};

// A tiny sample list — extend as needed or plug in your own data source.
const COUNTRIES: Country[] = [
    { code: "AU", name: "Australia", flag: "🇦🇺" },
    { code: "BE", name: "Belgium", flag: "🇧🇪" },
    { code: "BR", name: "Brazil", flag: "🇧🇷" },
    { code: "CA", name: "Canada", flag: "🇨🇦" },
    { code: "CN", name: "China", flag: "🇨🇳" },
    { code: "AE", name: "United Arab Emirates", flag: "🇦🇪" },
    { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
    { code: "US", name: "United States of America", flag: "🇺🇸" },
];

const SignupSelectCountry: React.FC<Props> = ({ progress = 0.5 }) => {
    const nav = useNavigation<any>();
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState<string | null>(null);
    const { colors, dark } = useTheme();

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return COUNTRIES;
        return COUNTRIES.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.code.toLowerCase().includes(q)
        );
    }, [query]);

    const _selectedCountry = useMemo(
        () => COUNTRIES.find((c) => c.code === selected) || null,
        [selected]
    );

    const renderItem = ({ item }: ListRenderItemInfo<Country>) => {
        const isSelected = selected === item.code;
        return (
            <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.cell, isSelected && styles.cellSelected, {
                    backgroundColor: dark ? COLORS.dark2 : "#FFFFFF",
                    borderColor: dark ? COLORS.grayscale700 : "#E5E7EB",
                }]}
                onPress={() => setSelected(item.code)}
            >
                <View style={styles.flagBubble}>
                    <Text style={styles.flagText}>{item.flag}</Text>
                </View>

                <Text style={[styles.countryName, {
                    color: dark ? COLORS.white : "#0A0A0A",
                }]} numberOfLines={1}>
                    {item.name}
                </Text>

                <View style={{ flex: 1 }} />

                {isSelected ? (
                    <Ionicons name="checkmark" size={18} color={dark ? COLORS.white : "#0A0A0A"} />
                ) : (
                    <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
                )}
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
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
                }]}>Where do you come from? 🗺️</Text>
            </View>
            <Text style={[styles.subtitle, {
                color: dark ? COLORS.grayscale400 : COLORS.grayscale700,
            }]}>
                Select your country of origin. We will verify your identity in the next step of your residence.
            </Text>
            {/* Search input */}
            <View style={[styles.searchContainer, {
                backgroundColor: dark ? COLORS.dark3 : "#F5F7FA",
                borderColor: dark ? COLORS.dark3 : "#E8ECF2",
            }]}>
                <Ionicons name="search" size={18} color="#9CA3AF" />
                <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder="Search country"
                    placeholderTextColor="#B8BDC7"
                    style={[styles.searchInput, {
                        color: dark ? COLORS.white : "#0A0A0A"
                    }]}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="search"
                />
                {query.length > 0 && (
                    <TouchableOpacity onPress={() => setQuery("")} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                        <Ionicons name="close" size={18} color="#9CA3AF" />
                    </TouchableOpacity>
                )}
            </View>
            {/* List */}
            <FlatList
                data={filtered}
                keyExtractor={(item) => item.code}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            />
            <View style={[styles.bottomContainer, {
                backgroundColor: dark ? COLORS.dark1 : COLORS.white
            }]}>
                <Button
                    title="Continue"
                    onPress={() => nav.navigate("proofofresidency")}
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
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
        marginTop: 18,
        paddingHorizontal: 12,
        height: 48,
        borderRadius: 12,
        backgroundColor: "#F5F7FA",
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "#E8ECF2",
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 15,
        color: "#0A0A0A",
    },

    listContent: {
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 24,
    },

    cell: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "#E5E7EB",
        paddingHorizontal: 14,
        paddingVertical: 12,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 1,
    },
    cellSelected: {
        borderColor: "#0A0A0A",
        borderWidth: 1,
    },
    flagBubble: {
        height: 40,
        width: 56,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F7FAF7",
        marginRight: 12,
    },
    flagText: { fontSize: 22 },
    countryName: {
        fontSize: 16,
        fontFamily: "bold",
        color: "#0A0A0A",
    },

    bottomBar: {
        padding: 16,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "#EEF1F5",
        backgroundColor: "#FFFFFF",
    },
    cta: {
        height: 52,
        borderRadius: 26,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#9AF06E",
    },
    ctaDisabled: {
        opacity: 0.5,
    },
    ctaText: {
        color: "#0A0A0A",
        fontSize: 16,
        fontFamily: "bold",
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

export default SignupSelectCountry