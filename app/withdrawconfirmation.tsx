import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ImageSourcePropType, KeyboardAvoidingView, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, icons, images, SIZES } from '../constants';

// ---------------- Types ----------------
interface WithdrawConfirmationProps {
    recipient?: { name: string; email: string; avatar?: ImageSourcePropType };
    amount?: number; // dollars
    initialNotes?: string;
    onSend?: (payload: { amount: number; notes: string }) => void;
    onCancel?: () => void;
}

const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function WithdrawConfirmation({
    _recipient = { name: 'Alexia Hershey', email: 'alexia.hershey@gmail.com', avatar: images.user3 },
    amount = 1000,
    initialNotes = 'Withdraw for traveling and vacation needs.',
    onSend,
    onCancel,
}: WithdrawConfirmationProps) {
    const router = useRouter();
    const [notes, setNotes] = useState(initialNotes);
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    const handleCancel = () => {
        if (onCancel) onCancel();
        else router.back();
    };

    const handleWithdraw = () => {
        if (onSend) onSend({ amount, notes });
        navigation.navigate("withdrawsuccessful")
    };

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.headerBar}>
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
                    color: dark ? COLORS.white : COLORS.greyscale900
                }]}>Withdraw Now</Text>
                <View style={{ width: 26 }} />
            </View>

            <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={{ flex: 1 }}>
                <View style={styles.container}>
                    {/* Amount */}
                    <Text style={[styles.sectionLabel, {
                        marginTop: 22,
                        color: dark ? COLORS.grayscale100 : COLORS.greyscale900,
                    }]}>Amount to Top Up</Text>
                    <View style={[styles.amountCard, {
                        backgroundColor: dark ? COLORS.dark2 : '#F6F6F6',
                    }]}>
                        <Text style={[styles.amountText, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>${fmt(amount)}</Text>
                    </View>

                    <Text style={[styles.sectionLabel, {
                        marginTop: 22,
                        color: dark ? COLORS.grayscale100 : COLORS.greyscale900,
                    }]}>Top Up Method</Text>
                    <View style={[styles.card, {
                        backgroundColor: dark ? COLORS.dark2 : COLORS.secondaryWhite,
                    }]}>
                        <View style={styles.visaRow}>
                            <Image source={images.visa} resizeMode="contain" style={styles.visaIcon} />
                            <Text style={[styles.cardNumber, {
                                color: dark ? COLORS.white : COLORS.greyscale900
                            }]}>•••• •••• •••• •••• 4679</Text>
                        </View>
                        <TouchableOpacity onPress={() => navigation.navigate("selecttopupmethod")}>
                            <Text style={[styles.cardText, {
                                color: dark ? COLORS.white : COLORS.green2
                            }]}>Change</Text>
                        </TouchableOpacity>
                    </View>
                    {/* Notes */}
                    <Text style={[styles.sectionLabel, {
                        marginTop: 22,
                        color: dark ? COLORS.grayscale100 : COLORS.greyscale900,
                    }]}>Add Notes</Text>
                    <TextInput
                        value={notes}
                        onChangeText={setNotes}
                        style={[styles.notesInput, {
                            backgroundColor: dark ? COLORS.dark2 : '#F6F6F6',
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}
                        placeholder="Write a note..."
                        placeholderTextColor="#9CA3AF"
                        multiline
                        textAlignVertical="top"
                    />
                </View>

                {/* Bottom sticky actions */}
                <View style={[styles.bottomBar, { borderTopColor: dark ? COLORS.grayscale700 : '#EEE' }]}>
                    <TouchableOpacity style={[styles.bottomBtn, styles.cancelBtn]} onPress={handleCancel}>
                        <Text style={[styles.cancelText, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.bottomBtn, styles.primaryBtn]} onPress={handleWithdraw}>
                        <Text style={styles.primaryText}>Confirm Withdraw</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 8
    },
    sectionLabel: {
        fontSize: 18,
        color: COLORS.greyscale900,
        fontFamily: 'semiBold'
    },
    personRow: {
        marginTop: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8
    },
    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26
    },
    avatarFallback: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#EEE'
    },
    personName: {
        fontSize: 16,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    personEmail: {
        marginTop: 2,
        fontSize: 12,
        color: '#6A6A6A'
    },
    amountCard: {
        marginTop: 8,
        backgroundColor: '#F6F6F6',
        borderRadius: 8,
        paddingVertical: 18,
        paddingHorizontal: 12
    },
    amountText: {
        fontSize: 24,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    notesInput: {
        marginTop: 8,
        backgroundColor: '#F6F6F6',
        borderRadius: 12,
        minHeight: 110,
        padding: 12,
        fontSize: 14,
        color: COLORS.greyscale900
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
    cancelBtn: {
        backgroundColor: "transparent"
    },
    primaryBtn: {
        backgroundColor: '#A7EA6A'
    },
    cancelText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    primaryText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 16
    },
    card: {
        height: 86,
        width: SIZES.width - 32,
        borderRadius: 12,
        backgroundColor: COLORS.secondaryWhite,
        marginTop: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16
    },
    visaIcon: {
        height: 60,
        width: 60,
        marginRight: 12
    },
    cardNumber: {
        fontSize: 18,
        fontFamily: "bold",
        color: COLORS.greyscale900
    },
    cardText: {
        fontSize: 16,
        fontFamily: "bold",
        color: COLORS.green2
    },
    visaRow: {
        flexDirection: "row",
        alignItems: "center"
    }
});