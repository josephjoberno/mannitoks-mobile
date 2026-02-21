import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Image, ImageSourcePropType, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, icons } from '../constants';
// If you plan to actually share/download the receipt, wire these:
// import * as Sharing from 'expo-sharing';
// import * as FileSystem from 'expo-file-system';

// ---------------- Types ----------------
interface ReceiptProps {
    amount?: number;
    currency?: string;
    sender?: string;
    senderEmail?: string;
    recipient?: string;
    recipientEmail?: string;
    date?: string;
    transactionId?: string;
    referenceId?: string;
    notes?: string;
    brand?: string; // Mannitoks
    domain?: string; // www.mannitoks.yourdomain
}

const currencyFmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <View style={styles.row}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue} numberOfLines={1}>{value}</Text>
    </View>
);

const Divider = () => <View style={styles.divider} />;

// ---------------- Screen ----------------
export default function ReceiptScreen(props: ReceiptProps) {
    const [downloaded, setDownloaded] = useState(false);
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    const amount = props.amount ?? 125;
    const currencyCode = props.currency ?? 'USD';
    const sender = props.sender ?? 'Andrew Ainsley';
    const senderEmail = props.senderEmail ?? 'andrew.ainsley@gmail.com';
    const recipient = props.recipient ?? 'Kristin Watson';
    const recipientEmail = props.recipientEmail ?? 'kristin.watson@gmail.com';
    const date = props.date ?? 'Dec 24, 2025 · 09:40 AM';
    const transactionId = props.transactionId ?? '241220230940';
    const referenceId = props.referenceId ?? 'H37SK7D9';
    const notes = props.notes ?? 'Illustration Design Freelance Payments';
    const brand = props.brand ?? 'Mannitoks';
    const domain = props.domain ?? 'www.mannitoks.yourdomain';

    const onShare = () => {
        // TODO: use expo-sharing to share a generated PDF or image
    };

    const onDownload = async () => {
        // TODO: generate and save PDF/image; for now just toggle state
        setDownloaded(true);
    };

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={[styles.headerBar, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image
                        source={icons.back as ImageSourcePropType}
                        resizeMode='contain'
                        style={[styles.backIcon, {
                            tintColor: colors.text
                        }]}
                    />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, {
                    color: dark ? COLORS.white : COLORS.greyscale900,
                }]}>Receipt</Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity onPress={onShare} style={styles.headerIconBtn}>
                        <Feather name="share-2" size={20} color={dark ? COLORS.white : COLORS.greyscale900} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onDownload} style={styles.headerIconBtn}>
                        <Feather name="download" size={20} color={dark ? COLORS.white : COLORS.greyscale900} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 24, borderColor: '#16181D', borderWidth: 12 }}>
                {/* Card */}
                <View style={styles.cardWrap}>
                    <View style={styles.cardHeader}>
                        <Feather name="zap" size={18} color={COLORS.greyscale900} />
                        <Text style={styles.brandText}>{brand}</Text>
                    </View>
                    <Divider />

                    <View style={styles.amountPill}>
                        <Text style={styles.amountPillTitle}>Sent</Text>
                        <Text style={styles.amountPillValue}>${currencyFmt(amount)} {currencyCode}</Text>
                    </View>

                    <Row label="Sender" value={sender} />
                    <Row label="Email" value={senderEmail} />
                    <Row label="Recipient" value={recipient} />
                    <Row label="Email" value={recipientEmail} />
                    <Row label="Amount sent" value={`$${currencyFmt(amount)}`} />
                    <Row label="Date" value={date} />
                    <Row label="Transaction ID" value={transactionId} />
                    <Row label="Reference ID" value={referenceId} />
                    <Divider />
                    <Text style={styles.notesLabel}>Notes</Text>
                    <Text style={styles.notesText}>{notes}</Text>

                    <Divider />
                    <Text style={styles.footerSmall}>This receipt is proof of a valid transaction.</Text>
                    <Text style={styles.domain}>{domain}</Text>
                </View>

                {/* Downloaded Banner */}
                {downloaded && (
                    <View style={styles.downloadBanner}>
                        <View style={styles.bannerLeft}>
                            <Feather name="check" size={18} color={COLORS.greyscale900} />
                            <Text style={styles.bannerText}>Receipt Downloaded</Text>
                        </View>
                        <TouchableOpacity style={styles.bannerBtn}>
                            <Text style={styles.bannerBtnText}>View</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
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
        backgroundColor: COLORS.white,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        color: COLORS.greyscale900,
        fontSize: 20,
        fontFamily: 'bold'
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
    },
    headerIconBtn: {
        padding: 4
    },
    cardWrap: {
        marginVertical: 16,
        marginHorizontal: 6,
        backgroundColor: COLORS.white,
        borderRadius: 6,
        padding: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "center",
        gap: 8
    },
    brandText: {
        fontSize: 20,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginVertical: 12
    },
    amountPill: {
        backgroundColor: '#F3F3F3',
        borderRadius: 6,
        paddingVertical: 14,
        alignItems: 'center',
        marginVertical: 8,
    },
    amountPillTitle: {
        fontSize: 13,
        color: '#6A6A6A',
        fontFamily: 'regular'
    },
    amountPillValue: {
        marginTop: 6,
        fontSize: 24,
        fontFamily: 'bold',
        color: COLORS.greyscale900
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
    rowValue: {
        color: COLORS.greyScale800,
        fontSize: 14,
        fontFamily: 'semiBold',
        maxWidth: '58%',
        textAlign: 'right'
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
    footerSmall: {
        marginTop: 14,
        color: '#6A6A6A',
        fontSize: 12,
        textAlign: 'center'
    },
    domain: {
        marginTop: 6,
        color: '#2F9B41',
        fontSize: 14, textAlign: 'center',
        fontFamily: 'semiBold'
    },
    downloadBanner: {
        marginHorizontal: 16,
        marginTop: 16,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 14,
        borderColor: '#E6E6E6',
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    bannerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
    },
    bannerText: {
        fontSize: 14,
        color: COLORS.greyscale900,
        fontFamily: 'medium'
    },
    bannerBtn: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        height: 32,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center'
    },
    bannerBtnText: {
        color: COLORS.greyscale900,
        fontSize: 14,
        fontFamily: 'semiBold'
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 16,
    }
});
