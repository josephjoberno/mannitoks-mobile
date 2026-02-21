import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import React from 'react';
import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, illustrations } from '../constants';

// ---------------- Types ----------------
interface MoneyRequestProps {
    amount?: number;
    recipient?: string;
    email?: string;
    date?: string;
    transactionId?: string;
    referenceId?: string;
    notes?: string;
    onClose?: () => void;
    onDownload?: () => void;
    onShare?: () => void;
}

const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function MoneyRequest({
    amount = 250,
    recipient = 'Darron Kulikowski',
    email = 'darron.kulikowski@gmail.com',
    date = 'Dec 24, 2025 · 09:42 AM',
    transactionId = '241220230942',
    referenceId = 'J2D8ZOX4',
    notes = "I'm asking for a finance app project salary",
    _onClose,
    _onDownload,
    _onShare,
}: MoneyRequestProps) {
    const navigation = useNavigation<NavigationProp<any>>();
    const { colors, dark } = useTheme();

    const Row: React.FC<{ label: string; value: string; copyable?: boolean }> = ({ label, value, copyable }) => {
        const copy = async () => {
            try { await Clipboard.setStringAsync(value); } catch { }
        };
        return (
            <View style={styles.row}>
                <Text style={[styles.rowLabel, {
                    color: dark ? COLORS.grayscale200 : '#6A6A6A',
                }]}>{label}</Text>
                <View style={styles.rowValueWrap}>
                    <Text numberOfLines={1} style={[styles.rowValue, {
                        color: dark ? COLORS.white : COLORS.greyscale900,
                    }]}>{value}</Text>
                    {copyable && (
                        <TouchableOpacity onPress={copy} style={{ marginLeft: 6 }}>
                            <Feather name="copy" size={16} color={dark ? COLORS.white : COLORS.greyscale900} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.headerBar}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
                    <Feather name="x" size={22} color={dark ? COLORS.white : COLORS.greyscale900} />
                </TouchableOpacity>
            </View>

            <View style={{ paddingHorizontal: 16, paddingBottom: 16, flex: 1 }}>
                <View style={[styles.successIconCircle, { marginVertical: 12 }]}>
                    <Image source={dark ? illustrations.successDark : illustrations.success} resizeMode='contain' style={styles.successIcon} />
                </View>
                <Text style={[styles.amountText, {
                    color: dark ? COLORS.white : COLORS.greyscale900
                }]}>${fmt(amount)}</Text>
                <Text style={[styles.sentTo, {
                    color: dark ? COLORS.grayscale100 : '#6A6A6A',
                }]}>You requested to {recipient}</Text>
                <Text style={[styles.emailText, {
                    color: dark ? COLORS.grayscale100 : '#6A6A6A',
                }]}>{email}</Text>

                {/* Summary Card */}
                <View style={[styles.card, {
                    backgroundColor: dark ? COLORS.dark2 : COLORS.secondaryWhite,
                    borderColor: dark ? COLORS.dark2 : '#E6E6E6',
                }]}>
                    <Row label="You receive" value={`$${fmt(amount)}`} />
                    <Row label="To" value={recipient} />
                    <Row label="Email" value={email} />
                    <View style={styles.row}>
                        <Text style={[styles.rowLabel, {
                            color: dark ? COLORS.grayscale200 : '#6A6A6A',
                        }]}>Status</Text>
                        <View style={styles.statusBtn}>
                            <Text style={styles.statusText}>Unpaid</Text>
                        </View>
                    </View>
                    <Row label="Date" value={date} />
                    <Row label="Transaction ID" value={transactionId} copyable />
                    <Row label="Reference ID" value={referenceId} copyable />
                    <View style={[styles.cardDivider, {
                        backgroundColor: dark ? COLORS.grayscale400 : '#E6E6E6',
                    }]} />
                    <Text style={[styles.notesLabel, {
                        color: dark ? COLORS.white : '#6A6A6A',
                    }]}>Notes</Text>
                    <Text style={[styles.notesText, {
                        color: dark ? COLORS.white : COLORS.greyscale900,
                    }]}>{notes}</Text>
                </View>
            </View>

            {/* Bottom bar */}
            <View style={[styles.bottomBar, {
                borderTopColor: dark ? "transparent" : '#EEE'
            }]}>
                <TouchableOpacity style={[styles.bottomBtn, styles.outlineBtn]} onPress={() => navigation.navigate("(tabs)")}>
                    <Text style={[styles.outlineText, {
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>Download Receipt</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.bottomBtn, styles.primaryBtn]} onPress={() => navigation.navigate("(tabs)")}>
                    <Text style={styles.primaryText}>Share Receipt</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

// ---------------- Styles ----------------
const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    headerBar: {
        height: 48,
        paddingHorizontal: 16,
        justifyContent: 'center'
    },
    closeBtn: {
        alignSelf: 'flex-start',
        padding: 4
    },
    successIconCircle: {
        alignSelf: 'center',
        marginTop: 8,
        width: 72,
        height: 72,
        borderRadius: 36,
        borderWidth: 1,
        borderColor: '#CDEDC8',
        backgroundColor: '#CFF6D0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    amountText: {
        marginTop: 12,
        fontSize: 28,
        textAlign: 'center',
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    sentTo: {
        textAlign: 'center',
        color: '#6A6A6A',
        marginVertical: 12
    },
    emailText: {
        marginTop: 2,
        textAlign: 'center',
        color: '#6A6A6A'
    },
    card: {
        marginTop: 16,
        backgroundColor: COLORS.secondaryWhite,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#E6E6E6',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10
    },
    rowLabel: {
        color: '#6A6A6A',
        fontSize: 14,
        fontFamily: 'regular'
    },
    rowValueWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        maxWidth: '60%'
    },
    rowValue: {
        color: COLORS.greyscale900,
        fontSize: 14,
        fontFamily: 'semiBold'
    },
    cardDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginVertical: 12
    },
    notesLabel: {
        color: '#6A6A6A',
        fontSize: 14,
        fontFamily: 'regular'
    },
    notesText: {
        marginTop: 8,
        color: COLORS.greyscale900,
        fontSize: 14
    },
    bottomBar: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#EEE'
    },
    bottomBtn: {
        flex: 1,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.primary
    },
    outlineBtn: {
        backgroundColor: "transparent"
    },
    primaryBtn: {
        backgroundColor: '#A7EA6A'
    },
    outlineText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    primaryText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    successIcon: {
        width: 72,
        height: 72
    },
    statusBtn: {
        paddingHorizontal: 6,
        paddingVertical: 6,
        borderRadius: 4,
        backgroundColor: "#F75555"
    },
    statusText: {
        fontSize: 12,
        fontFamily: "bold",
        color: COLORS.white
    }
});
