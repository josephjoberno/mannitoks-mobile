import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import React, { useMemo, useRef, useState } from 'react';
import { Image, ImageSourcePropType, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { COLORS, icons, illustrations, images } from '../constants';

// ---------------- Types ----------------
export type IncomingStatus = 'Unpaid' | 'Paid' | 'Declined';

interface IncomingRequestProps {
    amount?: number; // 250
    name?: string; // Ronald Richards
    email?: string;
    date?: string;
    transactionId?: string;
    referenceId?: string;
    avatar?: ImageSourcePropType;
    notes?: string;
    initialStatus?: IncomingStatus; // Unpaid | Paid | Declined
}

const currency = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const StatusPill: React.FC<{ status: IncomingStatus }> = ({ status }) => {
    const { bg, border } = useMemo(() => {
        switch (status) {
            case 'Paid':
                return { bg: COLORS.primary, border: COLORS.primary };
            case 'Declined':
                return { bg: '#F75555', border: '#F75555' };
            default:
                return { bg: '#F75555', border: '#F75555' }; // Unpaid
        }
    }, [status]);
    return (
        <View style={[styles.statusPill, { backgroundColor: bg, borderColor: border }]}>
            <Text style={styles.statusPillText}>{status}</Text>
        </View>
    );
};

// ---------------- Screen ----------------
export default function TransactionIncomingRequestDetails(props: IncomingRequestProps) {
    const router = useRouter();
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    // data
    const amount = props.amount ?? 250;
    const name = props.name ?? 'Ronald Richards';
    const email = props.email ?? 'ronald.richards@gmail.com';
    const date = props.date ?? 'Dec 24, 2025 · 08:15 AM';
    const transactionId = props.transactionId ?? '241220230815';
    const referenceId = props.referenceId ?? 'F7H2K0X7';
    const avatar = props.avatar ?? images.user2;
    const notes = props.notes ?? 'Office Application Design Bill';

    const [status, setStatus] = useState<IncomingStatus>(props.initialStatus ?? 'Unpaid');

    // Bottom sheets
    const acceptSheetRef = useRef<any>(null);
    const successSheetRef = useRef<any>(null);
    const declineSheetRef = useRef<any>(null);
    const declinedSheetRef = useRef<any>(null);

    const openAccept = () => acceptSheetRef.current?.open();
    const openDecline = () => declineSheetRef.current?.open();

    const handleSendMoney = () => {
        acceptSheetRef.current?.close();
        setTimeout(() => {
            setStatus('Paid');
            successSheetRef.current?.open();
        }, 300);
    };

    const handleConfirmDecline = () => {
        declineSheetRef.current?.close();
        setTimeout(() => {
            setStatus('Declined');
            declinedSheetRef.current?.open();
        }, 300);
    };

    const LabelRow: React.FC<{ label: string; value?: string; rightEl?: React.ReactNode; copyable?: boolean }> = ({ label, value = '', rightEl, copyable }) => {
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
                    {rightEl ?? <Text numberOfLines={1} style={[styles.valueText, {
                        color: dark ? COLORS.white : COLORS.greyScale800,
                    }]}>{value}</Text>}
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
            {/* Header / Summary */}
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
                    <Text style={styles.headerTitle}>Incoming Request</Text>
                    <TouchableOpacity>
                        <Feather name="more-vertical" size={22} color={COLORS.greyscale900} />
                    </TouchableOpacity>
                </View>

                <View style={styles.summaryWrap}>
                    <Image source={avatar as ImageSourcePropType} style={styles.avatar} />
                    <Text style={[styles.amountText, { color: COLORS.greyscale900 }]}>
                        {status === 'Unpaid' ? '' : status === 'Paid' ? '' : ''}
                        {`$${currency(amount)}`}<Text style={styles.amountCurrency}></Text>
                    </Text>
                    <Text style={styles.personName}>{name}</Text>
                    <Text style={styles.personEmail}>{email}</Text>
                </View>
            </View>

            {/* Details */}
            <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 120 }}>
                <LabelRow label="Amount requested" value={`$${currency(amount)}`} />
                <LabelRow label="From" value={name} />
                <LabelRow label="Email" value={email} />
                <LabelRow label="Status" rightEl={<StatusPill status={status} />} />
                <LabelRow label="Date" value={date} />
                <LabelRow label="Transaction ID" value={transactionId} copyable />
                <LabelRow label="Reference ID" value={referenceId} copyable />

                <View style={[styles.divider, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />

                <Text style={[styles.notesLabel, {
                    color: dark ? COLORS.grayscale200 : '#6A6A6A',
                }]}>Notes</Text>
                <Text style={[styles.notesText, {
                    color: dark ? COLORS.white : COLORS.greyscale900
                }]}>{notes}</Text>
            </ScrollView>

            {/* Bottom Action Bar (fixed) */}
            {status === 'Unpaid' ? (
                <View style={styles.bottomBar}>
                    <TouchableOpacity style={[styles.roundBtn, styles.declineBtn]} onPress={openDecline}>
                        <Text style={[styles.roundBtnText, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.roundBtn, styles.acceptBtn]} onPress={openAccept}>
                        <Text style={[styles.roundBtnText, { color: COLORS.greyscale900 }]}>Accept Request</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={[styles.bottomBar, { paddingHorizontal: 16 }]}>
                    <TouchableOpacity style={[styles.receiptBtn]}>
                        <Text style={[styles.receiptText, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>View Receipt</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Accept Request Sheet */}
            <RBSheet ref={acceptSheetRef} height={420} customStyles={{
                container: {
                    borderTopLeftRadius: 14,
                    borderTopRightRadius: 14,
                    backgroundColor: dark ? COLORS.dark2 : COLORS.white
                }
            }}>
                <View style={styles.sheetHandle} />
                <Text style={[styles.sheetTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Accept Request</Text>
                <View style={[styles.sheetDivider, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />
                <View style={[styles.amountCard, { backgroundColor: dark ? COLORS.dark2 : '#F3F3F3', }]}>
                    <Text style={styles.amountCardLabel}>Amount requested</Text>
                    <Text style={[styles.amountCardValue, {
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>${currency(amount)}</Text>
                    <Text style={styles.amountCardSub}>This amount will be charged from your balance.</Text>
                </View>
                <View style={[styles.sheetDivider, { marginBottom: 2, backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />
                <Text style={[styles.sheetSectionTitle, { color: dark ? COLORS.white : '#6A6A6A' }]}>Send to</Text>
                <View style={styles.personRow}>
                    <Image source={avatar as ImageSourcePropType} style={styles.personAvatarSmall} />
                    <View>
                        <Text style={[styles.personName, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>{name}</Text>
                        <Text style={[styles.personEmail, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>{email}</Text>
                    </View>
                </View>
                <View style={styles.sheetActionsRow}>
                    <TouchableOpacity style={[styles.sheetActionBtn, styles.sheetCancel]} onPress={() => acceptSheetRef.current?.close()}>
                        <Text style={[styles.sheetActionText, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.sheetActionBtn, styles.sheetPrimary]} onPress={handleSendMoney}>
                        <Text style={[styles.sheetActionText, { color: COLORS.greyscale900 }]}>Send Money</Text>
                    </TouchableOpacity>
                </View>
            </RBSheet>

            {/* Money Sent Sheet (success) */}
            <RBSheet ref={successSheetRef} height={520}
                customStyles={{
                    container: {
                        borderTopLeftRadius: 14,
                        borderTopRightRadius: 14,
                        backgroundColor: dark ? COLORS.dark2 : COLORS.white
                    }
                }}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 48 }}>
                    <View style={styles.sheetTopXWrap}>
                        <TouchableOpacity onPress={() => successSheetRef.current?.close()}>
                            <Feather name="x" size={22} color={dark ? COLORS.white : COLORS.greyscale900} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.successIconCircle}>
                        <Image source={dark ? illustrations.successDark : illustrations.success} resizeMode='contain' style={styles.successIcon} />
                    </View>
                    <Text style={[styles.sentAmount, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>${currency(amount)}</Text>
                    <Text style={[styles.sentSubtitle, { color: dark ? COLORS.grayscale200 : '#6A6A6A' }]}>Sent to {name}</Text>
                    <Text style={[styles.personEmail, { color: dark ? COLORS.grayscale200 : COLORS.greyscale900 }]}>{email}</Text>

                    <View style={[styles.summaryCard, {
                        backgroundColor: dark ? COLORS.dark2 : COLORS.secondaryWhite,
                        borderWidth: dark ? 0.2 : 1,
                        borderColor: '#E6E6E6'
                    }]}>
                        <LabelRow label="You sent" value={`$${currency(amount)}`} />
                        <LabelRow label="To" value={name} />
                        <LabelRow label="Email" value={email} />
                        <LabelRow label="Date" value={date} />
                        <LabelRow label="Transaction ID" value={transactionId} copyable />
                        <LabelRow label="Reference ID" value={referenceId} copyable />
                        <View style={styles.cardDivider} />
                        <Text style={[styles.notesLabel, {
                            color: dark ? COLORS.white : '#6A6A6A',
                        }]}>Notes</Text>
                        <Text style={[styles.notesText, {
                            color: dark ? COLORS.white : COLORS.greyscale900,
                        }]}>{notes}</Text>
                    </View>

                    <View style={styles.sheetActionsRow}>
                        <TouchableOpacity 
                         onPress={() => { 
                            successSheetRef.current?.close()
                            navigation.navigate("transactionreceipt") } 
                        }
                         style={[styles.sheetActionBtn, styles.sheetCancel]}>
                            <Text style={[styles.sheetActionText, {
                                color: dark ? COLORS.white : COLORS.greyscale900
                            }]}>Download Receipt</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.sheetActionBtn, styles.sheetPrimary]}>
                            <Text style={[styles.sheetActionText, { color: COLORS.greyscale900 }]}>Share Receipt</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </RBSheet>

            {/* Decline Confirm Sheet */}
            <RBSheet ref={declineSheetRef} height={280} customStyles={{
                container: {
                    borderTopLeftRadius: 14,
                    borderTopRightRadius: 14,
                    backgroundColor: dark ? COLORS.dark2 : COLORS.white
                }
            }}>
                <View style={styles.sheetHandle} />
                <Text style={[styles.sheetTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Decline Request</Text>
                <View style={[styles.sheetDivider, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />
                <Text style={[styles.declineText, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Decline request ${currency(amount)} from {name}?</Text>
                <View style={styles.sheetActionsRow}>
                    <TouchableOpacity style={[styles.sheetActionBtn, styles.sheetCancel]} onPress={() => declineSheetRef.current?.close()}>
                        <Text style={[styles.sheetActionText, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>No, Don&apos;`t Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.sheetActionBtn, styles.sheetPrimary]} onPress={handleConfirmDecline}>
                        <Text style={[styles.sheetActionText, { color: COLORS.greyscale900 }]}>Yes, Decline</Text>
                    </TouchableOpacity>
                </View>
            </RBSheet>

            {/* Declined Result Sheet */}
            <RBSheet ref={declinedSheetRef} height={200} customStyles={{
                container: {
                    borderTopLeftRadius: 14,
                    borderTopRightRadius: 14,
                    backgroundColor: dark ? COLORS.dark2 : COLORS.white
                }
            }} >
                <View style={[styles.successIconCircle, { marginTop: 32 }]}>
                    <Image source={dark ? illustrations.successDark : illustrations.success} resizeMode='contain' style={styles.successIcon} />
                </View>
                <Text style={[styles.declinedDone, {
                    color: dark ? COLORS.white : COLORS.greyscale900
                }]}>Request declined!</Text>
            </RBSheet>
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
        backgroundColor:
            COLORS.primary,
        paddingTop: 42
    },
    headerBar: {
        height: 48,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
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
        color: COLORS.greyscale900,
        fontFamily: "regular",
        textAlign: "center"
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
        fontFamily: 'bold'
    },
    copyBtn: {
        marginLeft: 4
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
    bottomBar: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        gap: 12
    },
    roundBtn: {
        flex: 1,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5
    },
    declineBtn: {
        borderColor: COLORS.primary,
        backgroundColor: "transparent"
    },
    acceptBtn: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primary
    },
    roundBtnText: {
        fontSize: 16,
        fontFamily: 'semiBold'
    },
    receiptBtn: {
        flex: 1,
        height: 54,
        borderRadius: 27,
        borderWidth: 1.5,
        borderColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    receiptText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    statusPill: {
        paddingHorizontal: 12,
        height: 28,
        borderRadius: 4,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    statusPillText: {
        fontSize: 12,
        fontFamily: 'semiBold',
        color: COLORS.white
    },
    // Sheets
    sheet: {
        borderTopLeftRadius: 14,
        borderTopRightRadius: 14
    },
    sheetHandle: {
        alignSelf: 'center',
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#DDD',
        marginVertical: 8
    },
    sheetTitle: {
        fontSize: 24,
        fontFamily: 'bold',
        color: COLORS.greyscale900,
        textAlign: 'center'
    },
    sheetDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginTop: 12,
        marginBottom: 16
    },
    amountCard: {
        backgroundColor: '#F3F3F3',
        borderRadius: 8,
        paddingVertical: 24,
        alignItems: 'center',
        marginHorizontal: 16
    },
    amountCardLabel: {
        fontSize: 13,
        color: '#6A6A6A',
        fontFamily: "regular"
    },
    amountCardValue: {
        marginTop: 6,
        fontSize: 32,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    amountCardSub: {
        marginTop: 6,
        fontSize: 12,
        color: '#6A6A6A',
        fontFamily: "regular"
    },
    sheetSectionTitle: {
        marginTop: 16,
        marginHorizontal: 16,
        fontSize: 14,
        color: '#6A6A6A',
        fontFamily: "regular"
    },
    personRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginHorizontal: 16,
        marginTop: 10
    },
    personAvatarSmall: {
        width: 44,
        height: 44,
        borderRadius: 22
    },
    sheetActionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 24,
        marginHorizontal: 16
    },
    sheetActionBtn: {
        flex: 1,
        height: 54,
        borderRadius: 27,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.primary
    },
    sheetCancel: {
        backgroundColor: "transparent"
    },
    sheetPrimary: {
        backgroundColor: COLORS.primary
    },
    sheetActionText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    sheetTopXWrap: {
        alignItems: 'flex-start',
        paddingHorizontal: 16,
        paddingTop: 12
    },
    successIconCircle: {
        alignSelf: 'center',
        marginTop: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    sentAmount: {
        marginTop: 12,
        fontSize: 28,
        textAlign: 'center',
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    sentSubtitle: {
        marginTop: 4,
        textAlign: 'center',
        color: '#6A6A6A'
    },
    summaryCard: {
        margin: 16,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#E6E6E6'
    },
    cardDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginVertical: 12
    },
    declineText: {
        marginHorizontal: 16,
        textAlign: 'center',
        color: COLORS.greyscale900,
        fontSize: 20,
        fontFamily: "semiBold",
        marginVertical: 24
    },
    declinedDone: {
        marginTop: 12,
        textAlign: 'center',
        fontSize: 20,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 16,
    },
    successIcon: {
        width: 72,
        height: 72
    }
});