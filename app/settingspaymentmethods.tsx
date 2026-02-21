import { NavigationProp, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useState } from 'react';
import { Image, ImageSourcePropType, ImageStyle, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import { COLORS, icons, images, SIZES } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

type MethodKey = 'paypal' | 'googlepay' | 'applepay' | 'mc4679' | 'visa5567';

// Payment Methods Settings screen
const SettingsPaymentMethods = () => {
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();
    const [methods, setMethods] = useState<Record<MethodKey, boolean>>({
        paypal: true,
        googlepay: true,
        applepay: true,
        mc4679: true,
        visa5567: true,
    });

    const toggle = useCallback((key: MethodKey) => {
        // Hook up to your real connect/disconnect flow
        setMethods(prev => ({ ...prev, [key]: !prev[key] }));
    }, []);

    const onAddNew = useCallback(() => {
        navigation.navigate("addnewpayment")
    }, [navigation]);

    const PaymentCard = ({ icon, label, connected, onPress }: CardProps) => {
        return (
            <TouchableOpacity style={[styles.card, { backgroundColor: dark ? COLORS.dark2 : '#FFFFFF' }]} activeOpacity={0.85} onPress={onPress}>
                <View style={styles.cardLeft}>
                    <Image source={icon} style={styles.logo} resizeMode="contain" />
                    <Text style={[styles.cardLabel, { color: dark ? COLORS.white : '#0F0F0F' }]}>{label}</Text>
                </View>
                <Text style={styles.statusConnected}>{connected ? 'Connected' : 'Connect'}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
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
                    <Text style={[styles.title, { color: colors.text }]}>Payment Methods</Text>
                </View>
                <ScrollView
                    style={styles.list}
                    contentContainerStyle={{ paddingBottom: 120 }}
                    showsVerticalScrollIndicator={false}>
                    <PaymentCard
                        icon={images.paypal}
                        label="PayPal"
                        connected={methods.paypal}
                        onPress={() => toggle('paypal')}
                    />
                    <PaymentCard
                        icon={images.googlePay}
                        label="Google Pay"
                        connected={methods.googlepay}
                        onPress={() => toggle('googlepay')}
                    />
                    <PaymentCard
                        icon={images.applePay}
                        label="Apple Pay"
                        connected={methods.applepay}
                        onPress={() => toggle('applepay')}
                    />
                    <PaymentCard
                        icon={images.mastercardPay}
                        label="••• ••• ••• ••• 4679"
                        connected={methods.mc4679}
                        onPress={() => toggle('mc4679')}
                    />
                    <PaymentCard
                        icon={images.visa}
                        label="••• ••• ••• ••• 5567"
                        connected={methods.visa5567}
                        onPress={() => toggle('visa5567')}
                    />
                </ScrollView>

                {/* Bottom CTA */}
                <View style={[styles.footer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
                    <TouchableOpacity activeOpacity={0.9} style={styles.addBtn} onPress={onAddNew}>
                        <Text style={styles.addBtnPlus}>＋</Text>
                        <Text style={styles.addBtnText}>Add New Payment</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

type CardProps = {
    icon: any;
    label: string;
    connected: boolean;
    onPress?: () => void;
};

const styles = StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        paddingHorizontal: 16
    },
    list: {
        marginTop: 12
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
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 12,
        elevation: 2,
        height: 92,
    },
    cardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
    },
    logo: {
        width: 60,
        height: 60
    },
    cardLabel: {
        fontSize: 16,
        fontFamily: 'bold',
        color: '#0F0F0F'
    },
    statusConnected: {
        fontSize: 14,
        fontFamily: 'bold',
        color: '#9E9E9E'
    },
    footer: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: COLORS.white,
        paddingVertical: 16,
        paddingHorizontal: 16
    },
    addBtn: {
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary ?? '#FF4D4F',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    addBtnPlus: {
        color: COLORS.greyscale900,
        fontSize: 18,
        marginTop: -2
    },
    addBtnText: {
        color: COLORS.greyscale900,
        fontSize: 16,
        fontFamily: 'bold'
    },
    headerContainer: {
        backgroundColor: COLORS.white,
        width: SIZES.width - 32,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
        marginTop: 12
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

export default SettingsPaymentMethods;