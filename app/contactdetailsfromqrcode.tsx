import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ImageSourcePropType, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, icons, images } from '../constants';

// ---------------- Types ----------------
interface ContactDetailsFromQrCodeProps {
    name?: string;
    email?: string;
    avatar?: ImageSourcePropType;
    onRequest?: () => void;
    onSend?: () => void;
    onDelete?: () => Promise<void> | void; // callback when deletion confirmed
}

export default function ContactDetails({
    name = 'Charlotte Hanlin',
    email = 'charlotte.hanlin@gmail.com',
    avatar = images.user3,
    _onRequest,
    _onSend,
    _onDelete,
}: ContactDetailsFromQrCodeProps) {
    const router = useRouter();
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.headerBar}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Image
                        source={icons.close as ImageSourcePropType}
                        resizeMode='contain'
                        style={[styles.backIcon, { tintColor: colors.text }]}
                    />
                </TouchableOpacity>
            </View>

            <View style={{ marginVertical: 80 }}>
                {/* Content */}
                <View style={styles.centerWrap}>
                    <Image source={avatar as ImageSourcePropType} style={styles.avatar} />
                    <Text style={[styles.name, {
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>{name}</Text>
                    <Text style={[styles.email, {
                        color: dark ? COLORS.white : COLORS.greyscale900,
                    }]}>{email}</Text>
                    <Text style={[styles.metaText, {
                        color: dark ? COLORS.white : '#9CA3AF'
                    }]}>Mannitoks Account</Text>
                </View>

                <View style={[styles.divider, {
                    backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                }]} />

                <View style={styles.infoView}>
                    <Text style={[styles.infoText, {
                        color: dark ? COLORS.white : COLORS.grayscale700
                    }]}>This account is not in your contacts yet.</Text>
                </View>

                <View style={{ paddingHorizontal: 16, alignItems: "center" }}>
                    <TouchableOpacity style={styles.accountBtn} onPress={() => navigation.navigate("addnewcontact")}>
                        <Text style={[styles.accountText, {
                            color: dark ? COLORS.white : COLORS.greyscale900,
                        }]}>Add to My Contact</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Bottom sticky actions */}
            <View style={[styles.bottomBar, {
                borderTopColor: dark ? COLORS.grayscale700 : '#EEE'
            }]}>
                <TouchableOpacity style={[styles.bottomBtn, styles.outlineBtn]} onPress={() => navigation.navigate("requestmoney")}>
                    <Text style={[styles.outlineText, {
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>Request Money</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.bottomBtn, styles.primaryBtn]} onPress={() => navigation.navigate("sendmoney")}>
                    <Text style={styles.primaryText}>Send Money</Text>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    centerWrap: {
        alignItems: 'center',
        marginTop: 12
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50
    },
    name: {
        marginTop: 14,
        fontSize: 18, fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    email: {
        marginTop: 6,
        fontSize: 13,
        color: COLORS.greyscale900,
        fontFamily: "regular"
    },
    metaText: {
        marginTop: 6,
        fontSize: 13,
        color: '#9CA3AF'
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginVertical: 16
    },
    accountBtn: {
        height: 48,
        borderRadius: 24,
        borderWidth: 1.5,
        borderColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        width: 180
    },
    accountText: {
        color: COLORS.greyscale900,
        fontFamily: 'semiBold',
        fontSize: 16
    },
    bottomBar: {
        position: "absolute",
        bottom: 16,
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
    // Bottom sheets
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
        fontSize: 20,
        fontFamily: 'bold',
        color: '#EF4444',
        textAlign: 'center'
    },
    sheetDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginTop: 12,
        marginBottom: 16
    },
    sheetBody: {
        textAlign: 'center',
        color: COLORS.greyscale900,
        fontSize: 20,
        marginHorizontal: 16,
        fontFamily: "semiBold",
        marginVertical: 32
    },
    sheetActionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 16,
        marginHorizontal: 16
    },
    backIcon: {
        width: 24,
        height: 24,
        marginRight: 16,
    },
    successIcon: {
        width: 72,
        height: 72
    },
    successText: {
        marginTop: 12,
        textAlign: 'center',
        fontSize: 20,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    infoText: {
        fontSize: 16,
        fontFamily: "medium",
        color: COLORS.grayscale700
    },
    infoView: {
        paddingHorizontal: 16,
        alignItems: "center",
        marginVertical: 20
    }
});
