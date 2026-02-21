import { COLORS, icons, images } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { Feather, Ionicons } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, ImageSourcePropType, SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// ---------------- Types ----------------
export type NotificationKind =
    | 'app_update'
    | 'security'
    | 'incoming_request'
    | 'payments'
    | 'promo';


export interface NotificationItem {
    id: string;
    title: string;
    message: string;
    time: string;
    kind: NotificationKind;
    avatar?: ImageSourcePropType; // optional, used for requests
}

interface NotifSection { title: string; data: NotificationItem[] }

// ---------------- Mock Data ----------------
const SECTIONS: NotifSection[] = [
    {
        title: 'Today',
        data: [
            {
                id: 'n1',
                title: 'New Updates Available!',
                message: 'Update the Mannitoks app and enjoy new features for a better financial experience.',
                time: '09:41 AM',
                kind: 'app_update',
            },
            {
                id: 'n2',
                title: 'Enable 2-Factor\nAuthentication',
                message: 'Use two-factor authentication for extra security on your account.',
                time: '09:10 AM',
                kind: 'security',
            },
            {
                id: 'n3',
                title: 'Ronald Richards\nrequested $250.00',
                message: '',
                time: '08:15 AM',
                kind: 'incoming_request',
                avatar: images.user2,
            },
        ],
    },
    {
        title: 'Yesterday',
        data: [
            {
                id: 'n4',
                title: 'Multiple Payments Support\nUpdate!',
                message:
                    'Now you can add multiple cards. Go to Account → Payment methods to add another payment.',
                time: '09:47 AM',
                kind: 'payments',
            },
            {
                id: 'n5',
                title: 'Christmas and New Year\nPromotions!',
                message:
                    'Shop at your favorite merchants with a minimum purchase of $100 to get extra cashback up to 20%.',
                time: '',
                kind: 'promo',
            },
        ],
    },
];

// ---------------- Helpers ----------------
const StatusDot = () => <View style={styles.statusDot} />;


const RowActions: React.FC<{ kind: NotificationKind; onAccept?: () => void; onDecline?: () => void }> = ({ kind, onAccept, onDecline }) => {
    if (kind !== 'incoming_request') return <StatusDot />; // simple green dot
    return (
        <View style={styles.requestActions}>
            <TouchableOpacity onPress={onDecline} style={[styles.actionPill, styles.decline]}>
                <Feather name="x" size={16} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onAccept} style={[styles.actionPill, styles.accept]}>
                <Feather name="check" size={16} color={COLORS.greyscale900} />
            </TouchableOpacity>
        </View>
    );
};

const Notifications = () => {
    const { colors, dark } = useTheme();
    const navigation = useNavigation<NavigationProp<any>>();

    const Chevron = () => (
        <Ionicons name="chevron-forward" size={18} color={dark ? COLORS.grayscale700 : COLORS.grayscale700} />
    );

    const LeftGlyph: React.FC<{ kind: NotificationKind; avatar?: ImageSourcePropType }> = ({ kind, avatar }) => {
        if (avatar) {
            return <Image source={avatar} style={styles.avatar} />;
        }
        const common = (
            <View style={[styles.iconCircle, {
                borderColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                backgroundColor: dark ? COLORS.dark2 : COLORS.white
            }]}>
                {/* icon injected below */}
            </View>
        );
        switch (kind) {
            case 'app_update':
                return (
                    <View style={[styles.iconCircle, {
                        borderColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                        backgroundColor: dark ? COLORS.dark1 : COLORS.white
                    }]}>
                        <Feather name="download" size={18} color={dark ? COLORS.grayscale200 : COLORS.greyscale900} />
                    </View>
                );
            case 'security':
                return (
                    <View style={[styles.iconCircle, {
                        borderColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                        backgroundColor: dark ? COLORS.dark1 : COLORS.white
                    }]}>
                        <Feather name="shield" size={18} color={dark ? COLORS.grayscale200 : COLORS.greyscale900} />
                    </View>
                );
            case 'payments':
                return (
                    <View style={[styles.iconCircle, {
                        borderColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                        backgroundColor: dark ? COLORS.dark1 : COLORS.white
                    }]}>
                        <Feather name="credit-card" size={18} color={dark ? COLORS.grayscale200 : COLORS.greyscale900} />
                    </View>
                );
            case 'promo':
                return (
                    <View style={[styles.iconCircle, {
                        borderColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                        backgroundColor: dark ? COLORS.dark1 : COLORS.white
                    }]}>
                        <Feather name="shopping-bag" size={18} color={dark ? COLORS.grayscale200 : COLORS.greyscale900} />
                    </View>
                );
            default:
                return common;
        }
    };

    // ---------------- Row ----------------
    const NotificationRow: React.FC<{ item: NotificationItem; onPress?: () => void; onAccept?: () => void; onDecline?: () => void }> = ({ item, onPress, onAccept, onDecline }) => {
        return (
            <TouchableOpacity style={styles.row} activeOpacity={0.85} onPress={onPress}>
                <View style={styles.rowLeft}>
                    <LeftGlyph kind={item.kind} avatar={item.avatar} />
                    <View style={styles.rowTextWrap}>
                        <Text style={[styles.rowTitle, {
                            color: dark ? COLORS.white : COLORS.greyscale900
                        }]}>{item.title}</Text>
                        {!!item.message && <Text style={[styles.rowMsg, {
                            color: dark ? COLORS.grayscale200 : '#6A6A6A',
                        }]}>{item.message}</Text>}
                        {!!item.time && <Text style={[styles.rowTime, {
                            color: dark ? COLORS.grayscale200 : '#6A6A6A',
                        }]}>{item.time}</Text>}
                    </View>
                </View>
                <View style={styles.rowRight}>
                    <RowActions kind={item.kind} onAccept={onAccept} onDecline={onDecline} />
                    <Chevron />
                </View>
            </TouchableOpacity>
        );
    };

    /**
     * Header
     */
    const RenderHeader = () => {
        return (
            <View style={styles.headerContainer}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image
                            source={icons.back}
                            resizeMode="contain"
                            style={[
                                styles.backIcon,
                                { tintColor: dark ? COLORS.white : COLORS.greyscale900 },
                            ]}
                        />
                    </TouchableOpacity>
                </View>
                <Text
                    style={[
                        styles.headerTitle,
                        { color: dark ? COLORS.white : COLORS.greyscale900 },
                    ]}
                >
                    Notifications
                </Text>
                <TouchableOpacity>
                    <Image
                        source={icons.setting2Outline}
                        resizeMode="contain"
                        style={[
                            styles.moreCircleIcon,
                            { tintColor: dark ? COLORS.secondaryWhite : COLORS.greyscale900 },
                        ]}
                    />
                </TouchableOpacity>
            </View>
        );
    };

    const onPressRow = (_item: NotificationItem) => {
        // Navigate to details if you want (wire up with expo-router or navigation)
    };


    const acceptReq = (_item: NotificationItem) => {
        // handle accept
    };
    const declineReq = (_item: NotificationItem) => {
        // handle decline
    };

    return (
        <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                {RenderHeader()}
                <SectionList
                    sections={SECTIONS}
                    keyExtractor={(i) => i.id}
                    stickySectionHeadersEnabled={false}
                    renderSectionHeader={({ section }) => (
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, {
                                color: dark ? COLORS.white : '#6A6A6A',
                            }]}>{section.title}</Text>
                            <View style={[styles.sectionDivider, {
                                height: StyleSheet.hairlineWidth,
                                backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                            }]} />
                        </View>
                    )}
                    renderItem={({ item }) => (
                        <NotificationRow
                            item={item}
                            onPress={() => onPressRow(item)}
                            onAccept={() => acceptReq(item)}
                            onDecline={() => declineReq(item)}
                        />
                    )}
                    ItemSeparatorComponent={() => <View style={[styles.separator, {
                        height: StyleSheet.hairlineWidth,
                        backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6',
                    }]} />}
                    contentContainerStyle={{ paddingBottom: 28 }}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </SafeAreaView>
    )
};

const styles = StyleSheet.create({
    area: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: 16,
    },
    // header
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    backIcon: {
        height: 24,
        width: 24,
        tintColor: COLORS.black,
        marginRight: 16
    },
    headerTitle: {
        fontSize: 24,
        fontFamily: 'bold',
        color: COLORS.black
    },
    moreCircleIcon: {
        width: 24,
        height: 24,
        tintColor: COLORS.black,
        marginLeft: 12
    },
    sectionHeader: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 10
    },
    sectionTitle: {
        color: '#6A6A6A',
        fontSize: 13,
        fontFamily: 'semiBold'
    },
    sectionDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginTop: 8
    },
    row: {
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rowLeft: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'flex-start',
        flex: 1
    },
    rowRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
    },
    rowTextWrap: {
        flex: 1
    },
    rowTitle: {
        fontSize: 16,
        fontFamily: 'bold',
        color: COLORS.greyscale900
    },
    rowMsg: {
        marginTop: 4,
        fontSize: 12,
        lineHeight: 18,
        color: '#6A6A6A',
        fontFamily: 'regular'
    },
    rowTime: {
        marginTop: 8,
        fontSize: 11,
        color: '#6A6A6A',
        fontFamily: 'regular'
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: '#E6E6E6',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.white,
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#6FE17B'
    },
    requestActions: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center'
    },
    actionPill: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    decline: {
        backgroundColor: '#F75555'
    },
    accept: {
        backgroundColor: '#CFF6D0',
        borderWidth: 1,
        borderColor: '#B3EAB5'
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E6E6E6',
        marginLeft: 72
    },
})

export default Notifications