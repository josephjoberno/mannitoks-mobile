import { NavigationProp, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import { COLORS, icons, images, SIZES } from '../constants';
import { useTheme } from '../theme/ThemeProvider';

type MethodKey = 'paypal' | 'googlepay' | 'applepay' | 'mc4679' | 'visa5567' | 'amex8456';

const SelectTopupMethod = () => {
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();
    const [selected, setSelected] = useState<MethodKey>('mc4679');

    const sheetBg = dark ? COLORS.dark1 : COLORS.tertiaryWhite;
    const borderIdle = dark ? COLORS.dark3 : COLORS.grayscale200;
    const itemBg = dark ? COLORS.dark2 : COLORS.white;

    const PaymentRow = ({ icon, label, selected, onPress, bg, borderIdle, dark }: RowProps) => {
        return (
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={onPress}
                style={[
                    styles.row,
                    {
                        backgroundColor: bg,
                        borderColor: selected ? COLORS.black2 : borderIdle,
                        borderWidth: 1.5,
                    },
                ]}
            >
                <View style={styles.rowLeft}>
                    <Image source={icon} style={styles.logo} resizeMode="contain" />
                    <Text style={[styles.rowLabel, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>
                        {label}
                    </Text>
                </View>

                {selected && (
                    <Image
                        source={icons.check2}
                        resizeMode="contain"
                        style={[styles.check, { tintColor: dark ? COLORS.white : COLORS.black2 }]}
                    />
                )}
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: sheetBg }]}>
            <View style={[styles.container, { backgroundColor: sheetBg }]}>
                <StatusBar hidden />

                {/* Header */}
                <View style={styles.headerContainer}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image
                            source={icons.back as ImageSourcePropType}
                            resizeMode="contain"
                            style={[styles.backIcon, { tintColor: colors.text }]}
                        />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.text }]}>Select Payment Method</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('addnewpayment')}>
                        <Image source={icons.addition} resizeMode='contain' style={[styles.plusIcon, {
                            tintColor: dark ? COLORS.white : COLORS.greyscale900
                        }]} />
                    </TouchableOpacity>
                </View>

                {/* List */}
                <ScrollView
                    style={styles.list}
                    contentContainerStyle={{ paddingBottom: 120 }}
                    showsVerticalScrollIndicator={false}
                >
                    <PaymentRow
                        icon={images.paypal}
                        label="PayPal"
                        selected={selected === 'paypal'}
                        onPress={() => setSelected('paypal')}
                        bg={itemBg}
                        borderIdle={borderIdle}
                        dark={dark}
                    />
                    <PaymentRow
                        icon={images.googlePay}
                        label="Google Pay"
                        selected={selected === 'googlepay'}
                        onPress={() => setSelected('googlepay')}
                        bg={itemBg}
                        borderIdle={borderIdle}
                        dark={dark}
                    />
                    <PaymentRow
                        icon={images.applePay}
                        label="Apple Pay"
                        selected={selected === 'applepay'}
                        onPress={() => setSelected('applepay')}
                        bg={itemBg}
                        borderIdle={borderIdle}
                        dark={dark}
                    />
                    <PaymentRow
                        icon={images.mastercardPay}
                        label="••• ••• ••• ••• 4679"
                        selected={selected === 'mc4679'}
                        onPress={() => setSelected('mc4679')}
                        bg={itemBg}
                        borderIdle={borderIdle}
                        dark={dark}
                    />
                    <PaymentRow
                        icon={images.visa}
                        label="••• ••• ••• ••• 5567"
                        selected={selected === 'visa5567'}
                        onPress={() => setSelected('visa5567')}
                        bg={itemBg}
                        borderIdle={borderIdle}
                        dark={dark}
                    />

                </ScrollView>
                {/* Footer */}
                <View style={[styles.footer, { backgroundColor: sheetBg, borderTopColor: borderIdle }]}>
                    <TouchableOpacity activeOpacity={0.9} style={styles.ctaBtn} onPress={() => navigation.navigate("topupconfirmation")}>
                        <Text style={styles.ctaText}>Continue</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

type RowProps = {
    icon: any;
    label: string;
    selected: boolean;
    onPress?: () => void;
    bg: string;
    borderIdle: string;
    dark: boolean;
};

const styles = StyleSheet.create({
    area: {
        flex: 1
    },
    container: {
        flex: 1,
        paddingHorizontal: 16
    },
    list: {
        marginTop: 8
    },
    headerContainer: {
        width: SIZES.width - 32,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 12,
        marginBottom: 12,
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 8
    },
    title: {
        fontSize: 22,
        fontFamily: 'bold'
    },
    plus: {
        fontSize: 24,
        fontFamily: 'bold'
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 16,
        marginBottom: 14,
        height: 92,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
    },
    logo: {
        width: 60,
        height: 60
    },
    rowLabel: {
        fontSize: 16,
        fontFamily: 'bold'
    },
    check: {
        width: 24,
        height: 24
    },
    footer: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 12,
        borderTopWidth: 0.4,
    },
    ctaBtn: {
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    ctaText: {
        color: COLORS.greyscale900,
        fontSize: 16,
        fontFamily: 'bold'
    },
    plusIcon: {
        height: 24,
        width: 24,
        tintColor: COLORS.greyscale900
    },
    backgroundIllustration: {
        marginVertical: 24
    },
    successBtn: {
        width: "100%",
        marginTop: 12,
        borderRadius: 32
    },
    homeBtn: {
        width: "100%",
        marginTop: 12,
        borderRadius: 32,
        backgroundColor: COLORS.tansparentPrimary,
        borderColor: COLORS.tansparentPrimary,
    }
});

export default SelectTopupMethod;