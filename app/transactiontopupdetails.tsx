import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ImageSourcePropType, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, icons } from '../constants';

// ---------------- Types ----------------
interface TxnTopUpDetailsProps {
    amount?: number;
    name?: string;
    cardMasked?: string;
    paymentMethod?: string;
    date?: string;
    transactionId?: string;
    referenceId?: string;
    notes?: string;
}

const currency = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---------------- Screen ----------------
export default function TransactionTopUpDetails(props: TxnTopUpDetailsProps) {
    const router = useRouter();
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    const amount = props.amount ?? 640;
    const name = props.name ?? 'Andrew Ainsley';
    const cardMasked = props.cardMasked ?? '•••• •••• •••• 4679';
    const paymentMethod = props.paymentMethod ?? 'MasterCard';
    const date = props.date ?? 'Dec 23, 2023 · 10:25 AM';
    const transactionId = props.transactionId ?? '231220231025';
    const referenceId = props.referenceId ?? 'Z8H2K3F7';
    const notes = props.notes ?? 'Top up for monthly shopping needs';

    const LabelRow: React.FC<{ label: string; value: string; copyable?: boolean }> = ({ label, value, copyable }) => {
        const copy = async () => {
            if (!copyable) return;
            try { await Clipboard.setStringAsync(value); } catch { }
        };

        return (
            <View style={styles.labelRow}>
                <Text style={[styles.labelText, {
                    color: dark ? COLORS.white : '#6A6A6A'
                }]}>{label}</Text>
                <View style={styles.valueWrap}>
                    <Text numberOfLines={1} style={[styles.valueText, {
                        color: dark ? COLORS.white : COLORS.greyScale800,
                    }]}>{value}</Text>
                    {copyable && (
                        <TouchableOpacity onPress={copy} style={styles.copyBtn}>
                            <Feather name="copy" size={16} color={dark ? COLORS.white : COLORS.greyscale900} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        );
    };

    return (
        <View style={[styles.safe, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />
            {/* Top green summary */}
            <View style={styles.headerArea}>
                <View style={styles.headerBar}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Image
                            source={icons.back as ImageSourcePropType}
                            resizeMode='contain'
                            style={[styles.backIcon, {
                                tintColor: COLORS.greyscale900
                            }]}
                        />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Top Up</Text>
                    <TouchableOpacity>
                        <Feather name="more-vertical" size={22} color={COLORS.greyscale900} />
                    </TouchableOpacity>
                </View>

                <View style={styles.summaryWrap}>
                    <View style={styles.iconCircle}>
                        <Feather name="download" size={28} color={COLORS.greyscale900} />
                    </View>
                    <Text style={[styles.amountText, { color: COLORS.greyscale900 }]}>
                        <Text style={{ color: COLORS.greyscale900 }}>+ </Text>
                        {`$${currency(amount)}`}<Text style={styles.amountCurrency}>$</Text>
                    </Text>
                    <Text style={styles.personName}>{name}</Text>
                    <Text style={styles.personEmail}>{cardMasked}</Text>
                </View>
            </View>

            {/* Details */}
            <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 24 }}>
                <LabelRow label="You top up" value={`$${currency(amount)}`} />
                <LabelRow label="From" value={cardMasked} />
                <LabelRow label="Payment method" value={paymentMethod} />
                <LabelRow label="Date" value={date} />
                <LabelRow label="Transaction ID" value={transactionId} copyable />
                <LabelRow label="Reference ID" value={referenceId} copyable />

                <View style={[styles.divider, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />

                <Text style={[styles.notesLabel, { color: dark ? COLORS.grayscale200 : '#6A6A6A' }]}>Notes</Text>
                <Text style={[styles.notesText, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>{notes}</Text>

                <TouchableOpacity 
                  onPress={() => navigation.navigate("transactionreceipt")}
                  style={styles.receiptBtn}>
                    <Text style={[styles.receiptText, {
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>View Receipt</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

// ---------------- Styles ----------------
const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    headerArea: {
        backgroundColor: COLORS.primary,
        paddingTop: 42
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
    summaryWrap: {
        alignItems: 'center',
        paddingTop: 8,
        paddingBottom: 16
    },
    iconCircle: {
        width: 92,
        height: 92,
        borderRadius: 46,
        borderWidth: 1,
        borderColor: COLORS.greyscale900,
        alignItems: 'center',
        justifyContent: 'center',
    },
    amountText: {
        marginTop: 12,
        fontSize: 40,
        fontFamily: 'bold'
    },
    amountCurrency: {
        fontSize: 22,
        fontFamily: 'bold'
    },
    personName: {
        marginTop: 8,
        fontSize: 16,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    personEmail: {
        marginTop: 4,
        fontSize: 13,
        color: COLORS.greyscale900
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 16
    },
    labelRow: {
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    labelText: {
        fontSize: 14,
        color: '#6A6A6A',
        fontFamily: 'regular'
    },
    valueWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        maxWidth: '60%'
    },
    valueText: {
        fontSize: 14,
        color: COLORS.greyscale900,
        fontFamily: 'semiBold'
    },
    copyBtn: {
        marginLeft: 8
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginVertical: 12
    },
    notesLabel: {
        marginTop: 6,
        fontSize: 14,
        color: '#6A6A6A',
        fontFamily: 'regular'
    },
    notesText: {
        marginTop: 8,
        fontSize: 14,
        color: COLORS.greyscale900,
        fontFamily: 'regular'
    },
    receiptBtn: {
        marginTop: 20,
        height: 54,
        borderRadius: 27,
        borderWidth: 1.5,
        borderColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center'
    },
    receiptText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 16,
    }
});
