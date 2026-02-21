import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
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

export default function ContactDetails({
    name = 'Charlotte Hanlin',
    email = 'charlotte.hanlin@gmail.com',
    avatar = images.user3,
    isFavorite = true,
    _onRequest,
    _onSend,
    onDelete,
}: ContactDetailsProps) {
    const router = useRouter();
    const confirmSheetRef = useRef<any>(null);
    const doneSheetRef = useRef<any>(null);
    const [favorite, setFavorite] = useState(isFavorite);
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    const openConfirm = () => confirmSheetRef.current?.open();

    const confirmDelete = async () => {
        confirmSheetRef.current?.close();
        try { await onDelete?.(); } catch { }
        setTimeout(() => doneSheetRef.current?.open(), 250);
    };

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
                <TouchableOpacity onPress={() => setFavorite((f) => !f)}>
                    <Feather name={favorite ? 'star' : 'star'} size={22} color={favorite ? '#FFC850' : '#C9CDD1'} />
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
                        color: dark ? COLORS.white : COLORS.greyscale900
                    }]}>{email}</Text>
                    <Text style={[styles.metaText, {
                        color: dark ? COLORS.grayscale200 : '#9CA3AF'
                    }]}>Mannitoks Account</Text>
                </View>

                <View style={[styles.divider, {
                    backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                }]} />

                <View style={{ paddingHorizontal: 16, alignItems: "center" }}>
                    <TouchableOpacity style={styles.deleteBtn} onPress={openConfirm}>
                        <Text style={styles.deleteText}>Delete Contact</Text>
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

            {/* Confirm Delete Sheet */}
            <RBSheet ref={confirmSheetRef} height={300} customStyles={{
                container: {
                    borderTopLeftRadius: 14,
                    borderTopRightRadius: 14,
                    backgroundColor: dark ? COLORS.dark2 : COLORS.white
                }
            }}>
                <View style={styles.sheetHandle} />
                <Text style={styles.sheetTitle}>Delete Contact</Text>
                <View style={[styles.sheetDivider, {
                    backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6'
                }]} />
                <Text style={[styles.sheetBody, {
                    color: dark ? COLORS.white : COLORS.greyscale900,
                }]}>Delete {name} from your contacts?</Text>
                <View style={styles.sheetActionsRow}>
                    <TouchableOpacity style={[styles.sheetActionBtn, styles.sheetCancel]} onPress={() => confirmSheetRef.current?.close()}>
                        <Text style={[styles.sheetActionText, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.sheetActionBtn, styles.sheetDanger]} onPress={confirmDelete}>
                        <Text style={[styles.sheetActionText, { color: COLORS.greyscale900 }]}>Yes, Delete</Text>
                    </TouchableOpacity>
                </View>
            </RBSheet>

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
                }]}>Contact deleted!</Text>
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
        marginTop: 6,
        fontSize: 13,
        color: COLORS.greyscale900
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
        backgroundColor: "transparent"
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
});
