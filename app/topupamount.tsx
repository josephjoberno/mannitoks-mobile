import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { Image, ImageSourcePropType, Keyboard, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, icons } from '../constants';

// ---------------- Types ----------------
interface AmountToTopupProps {
    availableBalance?: number; // default 9645.5
    initialAmount?: number; // default 0
    onContinue?: (amount: number) => void; // amount in dollars
}

// Format cents to string 500.00
const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---------------- Screen ----------------
export default function AmountToTopup({ availableBalance = 9645.5, initialAmount = 0, onContinue }: AmountToTopupProps) {
    // keep value as cents to avoid float drift
    const [cents, setCents] = useState<number>(Math.round(initialAmount * 100));
    const navigation = useNavigation<NavigationProp<any>>();
    const { colors, dark } = useTheme();

    const amount = useMemo(() => cents / 100, [cents]);
    const balanceOk = amount > 0 && amount <= availableBalance;

    const onChange = (txt: string) => {
        // Allow digits only; interpret as cents
        const digits = txt.replace(/\D/g, '');
        const asCents = Math.min(999999999, parseInt(digits || '0', 10));
        setCents(asCents);
    };

    const onPressContinue = () => {
        if (!balanceOk) return;
        Keyboard.dismiss();
        if (onContinue) onContinue(amount);
        // else route forward if desired
        navigation.navigate("selecttopupmethod")
    };

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.headerBar}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image
                        source={icons.back as ImageSourcePropType}
                        resizeMode='contain'
                        style={[styles.backIcon, {
                            tintColor: COLORS.greyscale900
                        }]}
                    />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Amount to Top Up</Text>
                <View style={{ width: 26 }} />
            </View>

            {/* Big input */}
            <View style={styles.centerWrap}>
                <View style={styles.amountRow}>
                    <TextInput
                        value={fmt(amount)}
                        onChangeText={onChange}
                        keyboardType="number-pad"
                        style={styles.amountInput}
                        caretHidden={false}
                        allowFontScaling={false}
                        // selection={{ start: fmt(amount).length - 3, end: fmt(amount).length - 3 }}
                    />
                    <Text style={styles.currencyMark}>$</Text>
                </View>
                <Text style={styles.balanceText}>Available balance: ${fmt(availableBalance)}</Text>
            </View>

            {/* Bottom CTA */}
            <View style={[styles.bottomBar, { 
                backgroundColor: dark ? COLORS.dark1 : COLORS.white
            }]}>
                <TouchableOpacity
                    activeOpacity={balanceOk ? 0.9 : 1}
                    onPress={onPressContinue}
                    style={[styles.ctaBtn, !balanceOk && styles.ctaDisabled]}
                >
                    <Text style={[styles.ctaText, { opacity: balanceOk ? 1 : 0.6 }]}>Continue</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

// ---------------- Styles ----------------
const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: COLORS.primary
    },
    headerBar: {
        height: 48,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    centerWrap: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    amountRow: {
        flexDirection: 'row',
        alignItems: 'flex-end'
    },
    amountInput: {
        fontSize: 56,
        fontFamily: 'bold',
        color: COLORS.greyscale900,
        minWidth: 220,
        textAlign: 'right'
    },
    currencyMark: {
        marginLeft: 6,
        fontSize: 22,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    balanceText: {
        marginTop: 16,
        fontSize: 14,
        color: COLORS.greyscale900
    },
    bottomBar: {
        padding: 16,
        backgroundColor: COLORS.white
    },
    ctaBtn: {
        height: 56,
        borderRadius: 28,
        backgroundColor: '#A7EA6A',
        alignItems: 'center',
        justifyContent: 'center'
    },
    ctaText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    ctaDisabled: {
        opacity: 0.6
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 16,
    },
});