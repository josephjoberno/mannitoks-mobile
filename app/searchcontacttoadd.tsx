import { useTheme } from '@/theme/ThemeProvider';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { Image, ImageSourcePropType, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, icons, illustrations, images } from '../constants';

// ---------------- Types ----------------
interface ContactDetailsProps {
    name?: string;
    email?: string;
    avatar?: ImageSourcePropType;
    isFavorite?: boolean;
    onRequest?: () => void;
    onSend?: () => void;
    onDelete?: () => Promise<void> | void; // callback when deletion confirmed
}

export default function SearchContact({
    name = 'Brooklyn Simmons',
    email = 'brooklyn.simmons@gmail.com',
    avatar = images.user4,
    _isFavorite = true,
    _onRequest,
    _onSend,
    _onDelete,
}: ContactDetailsProps) {
    const router = useRouter();
    const doneSheetRef = useRef<any>(null);
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    const _openConfirm = () => doneSheetRef.current?.open();

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.headerBar}>
                <TouchableOpacity onPress={() => router.back()}>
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
                }]}>Contact</Text>
                <Text>{"    "}</Text>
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
                        color: dark ? COLORS.grayscale200 : '#9CA3AF'
                    }]}>Mannitoks Account</Text>
                </View>

                <View style={[styles.divider, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />

                <View style={{ paddingHorizontal: 16, alignItems: "center" }}>
                    <Text style={[styles.infoText, {
                        color: dark ? COLORS.grayscale100 : COLORS.grayscale700
                    }]}>This account is not in your contacts yet.</Text>
                </View>
            </View>

            {/* Bottom sticky actions */}
            <View style={[styles.bottomBar, {
                borderTopColor: dark ? COLORS.grayscale700 : '#EEE'
            }]}>
                <TouchableOpacity style={[styles.bottomBtn, styles.outlineBtn]} onPress={() => navigation.navigate("(tabs)")}>
                    <Text style={[styles.outlineText, {
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.bottomBtn, styles.primaryBtn]} onPress={() => doneSheetRef.current?.open()}>
                    <Text style={styles.primaryText}>Add to My Contact</Text>
                </TouchableOpacity>
            </View>
            {/* Deleted Result Sheet */}
            <RBSheet ref={doneSheetRef} height={200} customStyles={{
                container: {
                    borderTopLeftRadius: 14,
                    borderTopRightRadius: 14,
                    backgroundColor: dark ? COLORS.dark2 : COLORS.white
                }
            }}>
                <View style={[styles.successIconCircle, { marginTop: 32 }]}>
                    <Image source={dark ? illustrations.successDark : illustrations.success} resizeMode='contain' style={styles.successIcon} />
                </View>
                <Text style={[styles.successText, {
                    color: dark ? COLORS.white : COLORS.greyscale900
                }]}>Saved to contacts!</Text>
            </RBSheet>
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
        marginVertical: 12,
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
    deleteBtn: {
        height: 48,
        borderRadius: 24,
        borderWidth: 1.5,
        borderColor: '#F36868',
        alignItems: 'center',
        justifyContent: 'center',
        width: 180
    },
    deleteText: {
        color: '#D9534F',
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
        backgroundColor: COLORS.white
    },
    sheetDanger: {
        backgroundColor: '#A7EA6A'
    },
    sheetActionText: {
        fontSize: 16,
        fontFamily: 'semiBold',
        color: COLORS.greyscale900
    },
    successIconCircle: {
        alignSelf: 'center',
        marginTop: 16,
        width: 72,
        height: 72,
        borderRadius: 36,
        borderWidth: 1,
        borderColor: '#CDEDC8',
        backgroundColor: '#CFF6D0',
        alignItems: 'center',
        justifyContent: 'center'
    },
    doneText: {
        marginTop: 12,
        textAlign: 'center',
        fontSize: 16,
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
    }
});
