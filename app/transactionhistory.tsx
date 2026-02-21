import { COLORS, icons, images } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { Image, ImageSourcePropType, ScrollView, SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// ---------------- Types ----------------
export type TransactionKind =
  | 'sent'
  | 'income'
  | 'topup'
  | 'withdraw'
  | 'incoming_request'
  | 'outgoing_request';

export interface TransactionItem {
  id: string;
  name: string;
  time: string; // e.g. "09:40 AM"
  amount: number;
  kind: TransactionKind;
  avatar?: ImageSourcePropType; // local image or remote via {uri}
}

export interface TxnSection {
  title: string; // Today, Yesterday, Dec 22, 2023
  data: TransactionItem[];
}

// --------------- Mock Data (from UI) ---------------
const SECTIONS: TxnSection[] = [
  {
    title: 'Today',
    data: [
      { id: 't1', name: 'Kristin Watson', time: '09:40 AM', amount: 125, kind: 'sent', avatar: images.user1 },
      { id: 't2', name: 'Ronald Richards', time: '08:15 AM', amount: 250, kind: 'incoming_request', avatar: images.user2 },
    ],
  },
  {
    title: 'Yesterday',
    data: [
      { id: 'y1', name: 'Theresa Webb', time: '22:38 PM', amount: 180, kind: 'income', avatar: images.user3 },
      { id: 'y2', name: 'Maryland Winkles', time: '16:49 PM', amount: 90, kind: 'sent', avatar: images.user4 },
      { id: 'y3', name: 'Lili Luciana', time: '16:42 PM', amount: 210, kind: 'sent', avatar: images.user7 },
      { id: 'y4', name: 'Andrew Ainsley', time: '10:25 AM', amount: 640, kind: 'topup' },
    ],
  },
  {
    title: 'Dec 22, 2025',
    data: [
      { id: 'd1', name: 'Clinton Mcclure', time: '16:49 PM', amount: 145, kind: 'outgoing_request', avatar: images.user6 },
      { id: 'd2', name: 'Andrew Ainsley', time: '12:40 PM', amount: 500, kind: 'withdraw' },
    ],
  },
];

// --------------- Helpers ---------------
const currency = (n: number) =>
  n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });


const KIND_BADGE: Record<TransactionKind, string> = {
  sent: 'Sent',
  income: 'Income',
  topup: 'Top Up',
  withdraw: 'Withdraw',
  incoming_request: 'Incoming Request',
  outgoing_request: 'Outgoing Request',
};


const KIND_SIGN: Record<TransactionKind, '' | '+' | '-'> = {
  sent: '-',
  income: '+',
  topup: '+',
  withdraw: '-',
  incoming_request: '',
  outgoing_request: '+',
};


const KIND_COLOR: Partial<Record<TransactionKind, string>> = {
  income: COLORS.green2,
};

// Map kind -> route (Expo Router)
const KIND_ROUTE: Record<TransactionKind, string> = {
  sent: 'transactionsentdetails',
  income: 'transactionincomedetails',
  topup: 'transactiontopupdetails',
  withdraw: 'transactionwithdrawdetails',
  incoming_request: 'transactionincomingrequestdetails',
  outgoing_request: 'transactionoutgoingrequestdetails',
};


const TransactionHistory = () => {
  const { colors, dark } = useTheme();
  const navigation = useNavigation<NavigationProp<any>>();
  const [filter, setFilter] = useState<string>('All');

  const filteredSections = useMemo(() => {
    if (filter === 'All') return SECTIONS;

    const predicate = (k: TransactionKind) => {
      switch (filter) {
        case 'Income':
          return k === 'income';
        case 'Sent':
          return k === 'sent';
        case 'Request':
          return k === 'incoming_request' || k === 'outgoing_request';
        case 'Top Up':
          return k === 'topup';
        case 'Withdraw':
          return k === 'withdraw';
        default:
          return true;
      }
    };


    return SECTIONS.map((s) => ({ ...s, data: s.data.filter((d) => predicate(d.kind)) })).filter(
      (s) => s.data.length > 0,
    );
  }, [filter]);

  const RowIcon: React.FC<{ kind: TransactionKind }> = ({ kind }) => {
    const style = [styles.iconCircle];
    const iconColor = dark ? COLORS.white : COLORS.greyscale900;
    const size = 20;
    switch (kind) {
      case 'topup':
        return (
          <View style={[style, {
            backgroundColor: dark ? COLORS.dark1 : COLORS.white,
            borderColor: dark ? COLORS.grayscale700 : '#E6E6E6',
          }]}>
            <Feather name="download" size={size} color={iconColor} />
          </View>
        );
      case 'withdraw':
        return (
          <View style={[style, {
            backgroundColor: dark ? COLORS.dark1 : COLORS.white,
            borderColor: dark ? COLORS.grayscale700 : '#E6E6E6',
          }]}>
            <Feather name="upload" size={size} color={iconColor} />
          </View>
        );
      default:
        return (
          <View style={[styles.iconCircle, { backgroundColor: '#EEE' }]} />
        );
    }
  };

  // --------------- UI Components ---------------
  const FilterChip: React.FC<{ label: string; active?: boolean; onPress?: () => void }> = ({ label, active, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : undefined]}
      activeOpacity={0.85}
    >
      <Text style={[styles.chipText, active ? styles.chipTextActive : undefined, {
        color: dark ? active ? COLORS.greyscale900 : COLORS.white : COLORS.greyscale900,
      }]}>{label}</Text>
    </TouchableOpacity>
  );

  const ListHeader = ({
    active,
    onChange,
  }: {
    active: string;
    onChange: (v: string) => void;
  }) => (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {['All', 'Income', 'Sent', 'Request', 'Top Up', 'Withdraw'].map((lbl) => (
          <FilterChip key={lbl} label={lbl} active={active === lbl} onPress={() => onChange(lbl)} />
        ))}
      </ScrollView>
    </View>
  );

  const TransactionRow: React.FC<{ item: TransactionItem; onPress?: () => void }> = ({ item, onPress }) => {
    const color = dark ? COLORS.white : KIND_COLOR[item.kind] ?? COLORS.greyscale900;

    return (
      <TouchableOpacity style={styles.row} activeOpacity={0.85} onPress={onPress}>
        <View style={styles.rowLeft}>
          {item.avatar ? (
            <Image source={item.avatar as ImageSourcePropType} style={styles.avatar} />
          ) : (
            <RowIcon kind={item.kind} />
          )}
          <View>
            <Text style={[styles.rowTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>{item.name}</Text>
            <Text style={[styles.rowSub, { color: dark ? COLORS.greyscale500 : '#6A6A6A', }]}>{item.time}</Text>
          </View>
        </View>
        <View style={styles.rowRight}>
          <Text style={[styles.amountText, { color }]}>
            {KIND_SIGN[item.kind]}
            {`$${currency(item.amount)}`}
          </Text>
          <Text style={[styles.rowBadge, { color: dark ? COLORS.greyscale500 : '#6A6A6A', }]}>{KIND_BADGE[item.kind]}</Text>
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
          Transaction History
        </Text>
        <TouchableOpacity>
          <Image
            source={icons.search2}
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

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {RenderHeader()}
        <SectionList
          sections={filteredSections}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={<ListHeader active={filter} onChange={setFilter} />}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, {
                color: dark ? COLORS.grayscale400 : '#6A6A6A',
              }]}>{section.title}</Text>
            </View>
          )}
          renderItem={({ item }) => <TransactionRow item={item} onPress={() => navigation.navigate(KIND_ROUTE[item.kind])} />}
          ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />}
          contentContainerStyle={{ paddingBottom: 24 }}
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
  chipsRow: {
    paddingVertical: 10,
    gap: 10,
    marginTop: 10
  },
  chip: {
    paddingHorizontal: 16,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E6E6E6',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.greyscale900,
    fontFamily: 'medium',
  },
  chipTextActive: {
    color: COLORS.greyscale900,
    fontFamily: 'semiBold',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
  },
  sectionTitle: {
    color: '#6A6A6A',
    fontSize: 13,
    fontFamily: 'semiBold',
  },
  row: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  rowTitle: {
    fontSize: 16,
    fontFamily: 'bold',
    color: COLORS.greyscale900
  },
  rowSub: {
    marginTop: 2,
    fontSize: 11,
    color: '#6A6A6A',
    fontFamily: 'regular'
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
    fontFamily: 'regular'
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E6E6E6', marginLeft: 72
  },
})

export default TransactionHistory