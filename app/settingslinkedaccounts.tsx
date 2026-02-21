import { NavigationProp, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useState } from 'react';
import { Image, ImageSourcePropType, ImageStyle, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import { COLORS, icons, SIZES } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

type ProviderKey = 'google' | 'apple' | 'facebook' | 'twitter';

type CardProps = {
    icon: any;
    label: string;
    connected: boolean;
    onPress?: () => void;
};

// Settings Linked Accounts Screen
const SettingsLinkedAccounts = () => {
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    // Seeded state to match screenshot
    const [linked, setLinked] = useState<Record<ProviderKey, boolean>>({
        google: true,
        apple: true,
        facebook: false,
        twitter: false,
    });

    const toggle = useCallback((key: ProviderKey) => {
        // Replace with your connect/disconnect logic
        setLinked(prev => ({ ...prev, [key]: !prev[key] }));
    }, []);

    const AccountCard = ({ icon, label, connected, onPress }: CardProps) => {
        return (
            <TouchableOpacity
                activeOpacity={0.85}
                onPress={onPress}
                style={[styles.card, { backgroundColor: dark ? COLORS.dark2 : '#FFFFFF' }]}
            >
                <View style={styles.cardLeft}>
                    <Image source={icon} style={styles.icon} resizeMode="contain" />
                    <Text style={[styles.cardLabel, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>{label}</Text>
                </View>

                <Text style={[styles.status, connected ? styles.statusConnected : styles.statusConnect]}>
                    {connected ? 'Connected' : 'Connect'}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: dark ? COLORS.dark1 : COLORS.tertiaryWhite }]}>
            <View style={[styles.container, { backgroundColor: dark ? COLORS.dark1 : COLORS.tertiaryWhite }]}>
                <StatusBar hidden />
                <View style={[styles.headerContainer, {
                    backgroundColor: dark ? COLORS.dark1 : COLORS.tertiaryWhite
                }]}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image
                            source={icons.back as ImageSourcePropType}
                            resizeMode='contain'
                            style={[styles.backIcon, {
                                tintColor: colors.text
                            }]}
                        />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.text }]}>Linked Accounts</Text>
                </View>
                <ScrollView
                    style={styles.list}
                    contentContainerStyle={{ paddingBottom: 24 }}
                    showsVerticalScrollIndicator={false}
                >
                    <AccountCard
                        icon={icons.google}
                        label="Google"
                        connected={linked.google}
                        onPress={() => toggle('google')}
                    />
                    <AccountCard
                        icon={dark ? icons.appleWhite : icons.apple}
                        label="Apple"
                        connected={linked.apple}
                        onPress={() => toggle('apple')}
                    />
                    <AccountCard
                        icon={icons.facebook}
                        label="Facebook"
                        connected={linked.facebook}
                        onPress={() => toggle('facebook')}
                    />
                    <AccountCard
                        icon={icons.twitter}
                        label="Twitter"
                        connected={linked.twitter}
                        onPress={() => toggle('twitter')}
                    />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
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
    },
    list: {
        marginTop: 12,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginBottom: 14,
        height: 92,

        // shadow
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 12,
        elevation: 2,
    },
    cardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    icon: {
        width: 54,
        height: 54,
    },
    cardLabel: {
        fontSize: 16,
        fontFamily: 'bold',
        color: COLORS.greyscale900,
    },
    status: {
        fontSize: 14,
        fontFamily: 'bold',
    },
    statusConnected: {
        color: '#9E9E9E',
        fontFamily: "bold"
    },
    statusConnect: {
        color: '#FF4D4F',
        fontFamily: "bold"
    },
    headerContainer: {
        backgroundColor: COLORS.white,
        width: SIZES.width - 32,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12
    } as ViewStyle,
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 16,
    } as ImageStyle,
    title: {
        fontSize: 22,
        fontFamily: "bold",
        color: COLORS.black,
    } as TextStyle,
});

export default SettingsLinkedAccounts;