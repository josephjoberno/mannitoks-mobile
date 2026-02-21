import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ImageSourcePropType, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, icons, images } from '../constants';

// ---------------- Types ----------------
interface TxnOutgoingRequestDetailsProps {
    amount?: number; // 145
    name?: string; // Clinton Mcclure
    email?: string;
    date?: string; // Dec 22, 2025 · 16:49 PM
    transactionId?: string;
    referenceId?: string;
    avatar?: ImageSourcePropType;
    notes?: string;
    status?: 'Paid' | 'Pending' | 'Declined';
}

const currency = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const StatusPill: React.FC<{ status: TxnOutgoingRequestDetailsProps['status'] }>
    = ({ status }) => {
        const bg = status === 'Paid' ? COLORS.primary : status === 'Pending' ? '#FFF1BF' : '#FFD6D6';
        const border = status === 'Paid' ? COLORS.primary : status === 'Pending' ? '#FFE48A' : '#F3A2A2';
        const color = COLORS.greyscale900;
        return (
            <View style={[styles.statusPill, { backgroundColor: bg, borderColor: border }]}>
                <Text style={[styles.statusPillText, { color }]}>{status}</Text>
            </View>
        );
    };

// ---------------- Screen ----------------
export default function TransactionOutgoingRequestDetails(props: TxnOutgoingRequestDetailsProps) {
    const router = useRouter();
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    const amount = props.amount ?? 145;
    const name = props.name ?? 'Clinton Mcclure';
    const email = props.email ?? 'clinton.mcclure@gmail.com';
    const date = props.date ?? 'Dec 22, 2023 · 16:49 PM';
    const transactionId = props.transactionId ?? '221220231649';
    const referenceId = props.referenceId ?? 'X7V2Z8N3';
    const avatar = props.avatar ?? images.user6;
    const notes = props.notes ?? "I'm asking for a poster design salary";
    const status = props.status ?? 'Paid';

    const LabelRow: React.FC<{ label: string; value: string; copyable?: boolean; rightEl?: React.ReactNode }> = ({ label, value, copyable, rightEl }) => {
        const copy = async () => {
            if (!copyable) return;
            try { await Clipboard.setStringAsync(value); } catch { }
        };
        return (
            <View style={styles.labelRow}>
                <Text style={[styles.labelText, { color: dark ? COLORS.white : '#6A6A6A' }]}>{label}</Text>
                <View style={styles.valueWrap}>
                    {rightEl ? (
                        rightEl
                    ) : (
                        <Text numberOfLines={1} style={[styles.valueText, {
                            color: dark ? COLORS.white : COLORS.greyScale800,
                        }]}>{value}</Text>
                    )}
                    {copyable && !rightEl && (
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
                    <Text style={styles.headerTitle}>Outgoing Request</Text>
                    <TouchableOpacity>
                        <Feather name="more-vertical" size={22} color={COLORS.greyscale900} />
                    </TouchableOpacity>
                </View>

                <View style={styles.summaryWrap}>
                    <Image source={avatar as ImageSourcePropType} style={styles.avatar} />
                    <Text style={[styles.amountText, { color: COLORS.greyscale900 }]}>
                        <Text style={{ color: COLORS.greyscale900 }}>+ </Text>
                        {`$${currency(amount)}`}<Text style={styles.amountCurrency}>$</Text>
                    </Text>
                    <Text style={styles.personName}>{name}</Text>
                    <Text style={styles.personEmail}>{email}</Text>
                </View>
            </View>

            {/* Details */}
            <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 24 }}>
                <LabelRow label="You requested" value={`$${currency(amount)}`} />
                <LabelRow label="To" value={name} />
                <LabelRow label="Email" value={email} />
                <LabelRow label="Status" value={status} rightEl={<StatusPill status={status} />} />
                <LabelRow label="Date" value={date} />
                <LabelRow label="Transaction ID" value={transactionId} copyable />
                <LabelRow label="Reference ID" value={referenceId} copyable />

                <View style={[styles.divider, {
                    backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6'
                }]} />

                <Text style={[styles.notesLabel, {
                    color: dark ? COLORS.grayscale200 : '#6A6A6A',
                }]}>Notes</Text>
                <Text style={[styles.notesText, {
                    color: dark ? COLORS.white : COLORS.greyscale900
                }]}>{notes}</Text>

                <TouchableOpacity 
                  onPress={() => navigation.navigate("transactionreceipt")}
                  style={styles.receiptBtn} activeOpacity={0.9}>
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
    avatar: {
        width: 86,
        height: 86,
        borderRadius: 43,
        marginTop: 6
    },
    amountText: {
        marginTop: 12,
        fontSize: 40,
        fontFamily: 'bold',
        color: COLORS.greyscale900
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
        maxWidth: '60%',
        gap: 8
    },
    valueText: {
        fontSize: 14,
        color: COLORS.greyscale900,
        fontFamily: 'semiBold'
    },
    copyBtn: {
        marginLeft: 8
    },
    statusPill: {
        paddingHorizontal: 10,
        height: 26,
        borderRadius: 4,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    statusPillText: {
        fontSize: 12,
        fontFamily: 'semiBold'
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
