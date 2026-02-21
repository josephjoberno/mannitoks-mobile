import { useTheme } from '@/theme/ThemeProvider';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, ImageSourcePropType, SectionList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, images } from "../../constants";

// Types
export type TransactionKind = 'sent' | 'income' | 'topup' | 'incoming_request';

export interface TransactionItem {
  id: string;
  name: string;
  avatar?: string; // remote uri (optional)
  time: string; // e.g. "09:40 AM"
  amount: number; // positive number, we add symbol by kind
  kind: TransactionKind;
}

// Mock data inspired by the UI
const DATA: { title: string; data: TransactionItem[] }[] = [
  {
    title: 'Today',
    data: [
      {
        id: '1',
        name: 'Kristin Watson',
        time: '09:40 AM',
        amount: 125,
        kind: 'sent',
        avatar: images.user1
      },
      {
        id: '2',
        name: 'Ronald Richards',
        time: '08:15 AM',
        amount: 250,
        kind: 'incoming_request',
        avatar: images.user2
      },
    ],
  },
  {
    title: 'Yesterday',
    data: [
      {
        id: '3',
        name: 'Theresa Webb',
        time: '22:38 PM',
        amount: 180,
        kind: 'income',
        avatar: images.user3
      },
      {
        id: '4',
        name: 'Maryland Winkles',
        time: '16:49 PM',
        amount: 90,
        kind: 'sent',
        avatar: images.user4
      },
      {
        id: '5',
        name: 'Andrew Ainsley',
        time: '10:25 AM',
        amount: 640,
        kind: 'topup',
        avatar: images.user5
      },
    ],
  },
];

// Helper formatters
const currency = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Small circular avatar fallback (initials)
const FallbackAvatar: React.FC<{ name: string }> = ({ name }) => {
  const initials = name
    .split(' ')
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <View style={styles.avatarFallback}>
      <Text style={styles.avatarFallbackText}>{initials}</Text>
    </View>
  );
};

// Action button under the balance card
const ActionButton: React.FC<{ icon: React.ReactNode; label: string; onPress?: () => void }> = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.actionBtn} onPress={onPress}>
    <View style={styles.actionIcon}>{icon}</View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

export default function MannitoksHome() {
  const navigation = useNavigation<NavigationProp<any>>();
  const { dark } = useTheme();

  const kindMeta = (kind: TransactionKind) => {
  switch (kind) {
    case 'sent':
      return { sign: '-', color: dark ? COLORS.white : COLORS.greyscale900, badge: 'Sent' };
    case 'income':
      return { sign: '+', color: dark ? COLORS.white : COLORS.green2, badge: 'Income' };
    case 'topup':
      return { sign: '+', color: dark ? COLORS.white : COLORS.greyscale900, badge: 'Top Up' };
    case 'incoming_request':
      return { sign: '', color: dark ? COLORS.white : COLORS.greyscale900, badge: 'Incoming Request' };
  }
};

  // One transaction row
const TransactionRow: React.FC<{ item: TransactionItem }> = ({ item }) => {
  const meta = kindMeta(item.kind);
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        {item.avatar ? (
          <Image source={item.avatar as ImageSourcePropType} style={styles.avatar} />
        ) : (
          <FallbackAvatar name={item.name} />
        )}
        <View>
          <Text style={[styles.rowTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>{item.name}</Text>
          <Text style={[styles.rowSub, { 
            color: dark ? COLORS.greyscale500: '#6A6A6A',
          }]}>{item.time}</Text>
        </View>
      </View>

      <View style={styles.rowRight}>
        <Text style={[styles.amountText, { color: meta.color }]}>
          {meta.sign}
          {`$${currency(item.amount)}`}
        </Text>
        <Text style={[styles.rowBadge, { 
          color: dark ? COLORS.greyscale500 : '#6A6A6A',
        }]}>{meta.badge}</Text>
      </View>
    </View>
  );
};

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={[styles.sectionTitle, { 
       color: dark ? COLORS.white : '#6A6A6A',
    }]}>{title}</Text>
  </View>
);

  const ListHeader = () => (
  <View style={styles.listHeaderRow}>
    <Text style={[styles.listHeaderTitle, { 
      color: dark ? COLORS.white : COLORS.greyscale900
    }]}>Transaction History</Text>
    <TouchableOpacity 
      onPress={()=>navigation.navigate("transactionhistory")}
      style={styles.viewAllBtn}>
      <Text style={[styles.viewAllText, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>View All</Text>
      <Ionicons name="chevron-forward" size={18} color={dark ? COLORS.white : COLORS.greyscale900} />
    </TouchableOpacity>
  </View>
 );

const HeaderBar = () => (
  <View style={styles.headerBar}>
    {/* left glyph */}
    <MaterialCommunityIcons name="feather" size={22} color={COLORS.greyscale900} />
    <Text style={styles.headerTitle}>Mannitoks</Text>
    <View style={styles.headerRight}>
      <TouchableOpacity 
        onPress={()=>navigation.navigate("notifications")}
        style={styles.notificationDotContainer}>
        <Feather name="bell" size={22} color={COLORS.greyscale900} />
        <View style={styles.notificationDot} />
      </TouchableOpacity>
    </View>
  </View>
);

const BalanceCard = () => (
  <View style={styles.balanceCard}>
    <Text style={styles.balanceValue}>9,645.50<Text style={styles.balanceCurrency}>$</Text></Text>
    <Text style={styles.balanceLabel}>Available balance</Text>

    <View style={styles.actionsRow}>
      <ActionButton
        label="Send"
        icon={<Feather name="send" size={22} color={COLORS.greyscale900} />}
        onPress={()=>navigation.navigate("sendmoney")}
      />
      <ActionButton
        label="Request"
        icon={<Feather name="user" size={22} color={COLORS.greyscale900} />}
        onPress={()=>navigation.navigate("requestmoney")}
      />
      <ActionButton
        label="Top Up"
        icon={<Feather name="download" size={22} color={COLORS.greyscale900} />}
        onPress={()=>navigation.navigate("topupamount")}
      />
      <ActionButton
        label="Withdraw"
        icon={<Feather name="upload" size={22} color={COLORS.greyscale900} />}
        onPress={()=>navigation.navigate("withdrawamount")}
      />
    </View>
  </View>
);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {/* Top lime area */}
      <View style={styles.topArea}>
        <HeaderBar />
        <BalanceCard />
      </View>
      {/* Content card */}
      <View style={[styles.content, { 
         backgroundColor: dark ? COLORS.dark1 : COLORS.white, 
       }]}>
        <SectionList
          sections={DATA}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={ListHeader}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => <SectionHeader title={section.title} />}
          renderItem={({ item }) => <TransactionRow item={item} />}
          ItemSeparatorComponent={() => <View style={[styles.separator, { 
            backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6',
          }]} />}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

// ------------------------ Styles ------------------------
const styles = StyleSheet.create({
  safe: { 
    flex: 1, 
    backgroundColor: COLORS.primary
  },
  topArea: { 
    backgroundColor: COLORS.primary, 
    paddingHorizontal: 16, 
    paddingTop: 4, 
    paddingBottom: 12 
  },
  headerBar: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 24,
    fontFamily: 'bold',
    color: COLORS.greyscale900,
  },
  headerRight: { 
    width: 22, 
    alignItems: 'flex-end' 
  },
  notificationDotContainer: { 
    position: 'relative'
   },
  notificationDot: {
    position: 'absolute',
    right: -2,
    top: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#6FE17B', // small green dot as in mock
    borderWidth: 1,
    borderColor: COLORS.white,
  },

  balanceCard: { 
    alignItems: 'center', 
    paddingVertical: 8 
  },
  balanceValue: { 
    fontSize: 48, 
    fontFamily: 'bold', 
    color: COLORS.greyscale900, 
    letterSpacing: 0.5 
  },
  balanceCurrency: { 
    fontSize: 22, 
    fontFamily: 'bold' 
  },
  balanceLabel: { 
    marginTop: 8, 
    fontSize: 13, 
    color: COLORS.black
  },
  actionsRow: { 
    marginTop: 14, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    width: '100%', 
    paddingHorizontal: 6 
  },
  actionBtn: { 
    alignItems: 'center', 
    width: '24%'
   },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderColor: COLORS.greyscale900,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: { 
    marginTop: 8, 
    fontSize: 16, 
    color: COLORS.greyscale900,
    fontFamily: "bold"
  },
  content: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  listHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  listHeaderTitle: { 
    fontSize: 20, 
    fontFamily: 'bold', 
    color: COLORS.greyscale900
  },
  viewAllBtn: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  viewAllText: { 
    fontSize: 14, 
    fontFamily: 'medium', 
    color: COLORS.greyscale900, 
    marginRight: 4 
  },
  sectionHeader: { 
    paddingTop: 8, 
    paddingBottom: 6 
  },
  sectionTitle: { 
    color: '#6A6A6A',
    fontSize: 14, 
    fontFamily: 'semiBold' 
  },
  row: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingVertical: 14 
  },
  rowLeft: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12 
  },
  avatar: { 
    width: 44, 
    height: 44, 
    borderRadius: 22 
  },
  avatarFallback: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: '#EEE', 
    alignItems: 'center', 
    justifyContent: 'center'
   },
  avatarFallbackText: { 
    fontFamily: 'bold', 
    color: COLORS.gray 
  },
  rowTitle: { 
    fontSize: 16, 
    fontFamily: 'bold', 
    color: COLORS.greyscale900
  },
  rowSub: { 
    marginTop: 2, 
    fontSize: 11, 
    color: '#6A6A6A',
    fontFamily: "regular"
  },
  rowRight: { 
    alignItems: 'flex-end' 
  },
  amountText: { 
    fontSize: 16, 
    fontFamily: 'bold' 
  },
  rowBadge: { 
    marginTop: 2, 
    fontSize: 11, 
    color: '#6A6A6A',
    fontFamily: "regular"
  },
  separator: { 
    height: StyleSheet.hairlineWidth,
     backgroundColor: '#E6E6E6',
  },
});
