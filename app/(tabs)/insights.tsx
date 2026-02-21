import { COLORS, icons, images, SIZES } from '@/constants';
import { useTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, LayoutChangeEvent, Modal, Pressable, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { ScrollView } from 'react-native-virtualized-view';

// ---------------- Types ----------------
type RangeKey = 'today' | '7d' | '30d' | '1m' | '3m' | 'ytd' | 'ly' | 'all' | 'custom';

const RANGE_LABELS: Record<RangeKey, string> = {
  today: 'Today',
  '7d': 'Last 7 days',
  '30d': 'Last 30 days',
  '1m': 'Last month',
  '3m': 'Last 3 months',
  ytd: 'This year',
  ly: 'Last year',
  all: 'All time',
  custom: 'Custom range...',
};

// ---------------- Mock Data ----------------
const barData = [
  { day: 17, income: 410, expense: 330 },
  { day: 18, income: 480, expense: 360 },
  { day: 19, income: 350, expense: 420 },
  { day: 20, income: 370, expense: 340 },
  { day: 21, income: 630, expense: 500 },
  { day: 22, income: 428.5, expense: 380 },
  { day: 23, income: 520, expense: 450 },
  { day: 24, income: 560, expense: 470 },
];

const sparkIncome = [3200, 3300, 3150, 3340, 3400, 3490, 3564.5];
const sparkExpense = [2200, 2100, 2050, 2130, 2090, 2060, 2058.45];

// ---------------- Helpers ----------------
const fmtMoney = (n: number) => `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const buildLinePath = (values: number[], w: number, h: number, pad = 8) => {
  if (values.length === 0) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = (w - pad * 2) / (values.length - 1);
  const y = (v: number) => h - pad - ((v - min) / range) * (h - pad * 2);
  let d = `M ${pad} ${y(values[0])}`;
  values.forEach((v, i) => { if (i === 0) return; d += ` L ${pad + stepX * i} ${y(v)}`; });
  return d;
};

// ---------------- Components ----------------
const BarChart: React.FC<{
  data: { day: number; income: number; expense: number }[];
  selected?: number | null; // index
  onSelect?: (idx: number | null) => void;
}> = ({ data, selected, onSelect }) => {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const max = Math.max(...data.map((d) => Math.max(d.income, d.expense)));
  const yScale = (v: number) => (size.h - 40) * (v / Math.max(1, max));

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ w: width, h: height });
  };

  const barW = 16;
  const gap = 18;
  const groupW = barW * 2 + 8 + gap;
  const leftPad = 36;

  return (
    <View style={{ height: 200 }} onLayout={onLayout}>
      {size.w > 0 && (
        <Svg width={size.w} height={size.h}>
          {/* y grid labels */}
          {[100, 250, 400, 550].map((tick) => (
            <G key={tick}>
              <SvgText x={8} y={size.h - 20 - (size.h - 40) * (tick / Math.max(600, max))} fill="#9CA3AF" fontSize={10}>
                ${tick}
              </SvgText>
            </G>
          ))}
          {data.map((d, i) => {
            const gx = leftPad + i * groupW;
            const incH = yScale(d.income);
            const expH = yScale(d.expense);
            const baseline = size.h - 20;
            const isSel = selected === i;
            return (
              <G key={i}>
                {/* Bars */}
                <Rect x={gx} y={baseline - incH} width={barW} height={incH} rx={4} fill="#A7EA6A" />
                <Rect x={gx + barW + 8} y={baseline - expH} width={barW} height={expH} rx={4} fill="#FF6B6B" />
                {/* X label */}
                <SvgText x={gx + barW} y={baseline + 14} textAnchor="middle" fill="#9CA3AF" fontSize={10}>
                  {d.day}
                </SvgText>


                {/* Selection overlay */}
                {isSel && (
                  <G>
                    <Line x1={gx + barW} x2={gx + barW} y1={16} y2={baseline} stroke="#9CA3AF" strokeDasharray="4 4" />
                    <Rect x={gx - 16} y={6} rx={6} ry={6} width={64} height={24} fill="#CFF6D0" />
                    <SvgText x={gx + 16} y={22} textAnchor="middle" fill="#111" fontSize={12} fontWeight="bold">
                      {fmtMoney(d.income)}
                    </SvgText>
                  </G>
                )}
                {/* Touch zones */}
                <Rect
                  x={gx - 6}
                  y={0}
                  width={groupW}
                  height={baseline}
                  fill="transparent"
                  onPress={() => (onSelect ? onSelect(isSel ? null : i) : undefined)}
                />
              </G>
            );
          })}
        </Svg>
      )}
    </View>
  );
};


const InsightsScreen = () => {
  const { colors, dark } = useTheme();
  const [range, setRange] = useState<RangeKey>('7d');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedBar, setSelectedBar] = useState<number | null>(null);

  const totalIncome = sparkIncome[sparkIncome.length - 1];
  const totalExpense = sparkExpense[sparkExpense.length - 1];

  const StatsGrid = () => (
    <View style={[styles.statsCard, {
      backgroundColor: dark ? COLORS.dark2 : COLORS.white,
      borderColor: dark ? COLORS.dark2 : '#EEE',
    }]}>
      <Text style={[styles.sectionTitle, {
        color: dark ? COLORS.white : COLORS.greyscale900,
      }]}>Number of Transactions</Text>
      <View style={[styles.hr, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />
      <View style={styles.statsRow}>
        <View style={styles.statCell}><Text style={[styles.statValue, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>32</Text><Text style={[styles.statLabel, { color: dark ? COLORS.white : '#6A6A6A' }]}>Income</Text></View>
        <View style={styles.statCell}><Text style={[styles.statValue, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>24</Text><Text style={[styles.statLabel, { color: dark ? COLORS.white : '#6A6A6A' }]}>Sent</Text></View>
        <View style={styles.statCell}><Text style={[styles.statValue, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>15</Text><Text style={[styles.statLabel, { color: dark ? COLORS.white : '#6A6A6A' }]}>Request</Text></View>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statCell}><Text style={[styles.statValue, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>8</Text><Text style={[styles.statLabel, { color: dark ? COLORS.white : '#6A6A6A' }]}>Top Up</Text></View>
        <View style={styles.statCell}><Text style={[styles.statValue, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>6</Text><Text style={[styles.statLabel, { color: dark ? COLORS.white : '#6A6A6A' }]}>Withdraw</Text></View>
        <View style={styles.statCell}><Text style={[styles.statValue, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>85</Text><Text style={[styles.statLabel, { color: dark ? COLORS.white : '#6A6A6A' }]}>Total Transacti…</Text></View>
      </View>
    </View>
  );

  const SparkCard: React.FC<{ title: string; deltaText: string; deltaColor: string; total: number; values: number[]; stroke: string }>
    = ({ title, deltaText, deltaColor, total, values, stroke }) => {
      return (
        <View style={[styles.sparkCard, {
          borderColor: dark ? COLORS.dark2 : '#EEE',
          backgroundColor: dark ? COLORS.dark2 : COLORS.white
        }]}>
          <Text style={[styles.sparkTitle, { color: dark ? COLORS.white : '#6A6A6A' }]}>
            {title} <Text style={{ color: deltaColor, fontWeight: '600' }}>{deltaText}</Text>
          </Text>
          <Text style={[styles.sparkTotal, {
            color: dark ? COLORS.white : COLORS.greyscale900
          }]}>{fmtMoney(total)}</Text>
          <View style={{ height: 60 }}>
            <Svg width="100%" height="100%" viewBox="0 0 200 60">
              <Path d={buildLinePath(values, 200, 60, 6)} stroke={stroke} strokeWidth={2} fill="none" />
            </Svg>
          </View>
        </View>
      );
    };

  // Dropdown menu
  const RangePicker: React.FC<{ visible: boolean; onClose: () => void; onSelect: (k: RangeKey) => void }>
    = ({ visible, onClose, onSelect }) => (
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <Pressable style={styles.menuBackdrop} onPress={onClose} />
        <View style={[styles.menuWrap, {
          backgroundColor: dark ? COLORS.dark3 : COLORS.white,
          borderColor: dark ? COLORS.dark3 : '#EEE',
        }]}>
          {(Object.keys(RANGE_LABELS) as RangeKey[]).map((k) => (
            <TouchableOpacity key={k} style={styles.menuItem} onPress={() => { onSelect(k); onClose(); }}>
              <Text style={[styles.menuText, {
                color: dark ? COLORS.white : COLORS.greyscale900
              }]}>{RANGE_LABELS[k]}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Modal>
    );

  const renderHeader = () => {
    return (
      <View style={[styles.headerContainer, { backgroundColor: dark ? COLORS.dark1 : COLORS.white }]}>
        <TouchableWithoutFeedback>
          <Image source={images.logo2} resizeMode='contain' style={[styles.logoIcon, {
            tintColor: dark ? COLORS.white : COLORS.green2
          }]} />
        </TouchableWithoutFeedback>
        <Text style={[styles.headerTitle, { color: dark ? COLORS.white : COLORS.greyscale900 }]}>Insights</Text>
        <TouchableOpacity>
          <Image source={icons.moreVertical} resizeMode='contain' style={[styles.moreIcon, { tintColor: dark ? COLORS.white : COLORS.greyscale900 }]} />
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {renderHeader()}
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Chart Card */}
          <View style={[styles.card, {
            borderColor: dark ? COLORS.dark2 : '#EEE',
            backgroundColor: dark ? COLORS.dark2 : COLORS.white
          }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.sectionTitle, {
                color: dark ? COLORS.white : COLORS.greyscale900,
              }]}>Show Chart in</Text>
              <TouchableOpacity style={styles.rangeBtn} onPress={() => setMenuOpen(true)}>
                <Text style={styles.rangeText}>{RANGE_LABELS[range]}</Text>
                <Ionicons name="chevron-down" size={16} color={COLORS.greyscale900} />
              </TouchableOpacity>
            </View>
            <View style={[styles.hr, { backgroundColor: dark ? COLORS.grayscale700 : '#E6E6E6' }]} />
            <BarChart data={barData} selected={selectedBar} onSelect={setSelectedBar} />
          </View>

          {/* Spark cards */}
          <View style={styles.row2}>
            <SparkCard title="Income" deltaText=" + 5.6%" deltaColor="#2F9B41" total={totalIncome} values={sparkIncome} stroke="#A7EA6A" />
            <SparkCard title="Expense" deltaText=" - 3.2%" deltaColor="#FF6B6B" total={totalExpense} values={sparkExpense} stroke="#FF6B6B" />
          </View>

          {/* Stats */}
          <StatsGrid />
          <RangePicker visible={menuOpen} onClose={() => setMenuOpen(false)} onSelect={setRange} />
        </ScrollView>
      </View>
    </SafeAreaView>
  )
};

const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: COLORS.white
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 16
  },
  headerContainer: {
    width: SIZES.width - 32,
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: COLORS.white,
    paddingTop: 12,
    paddingBottom: 12
  },
  logoIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.green2
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "bold",
    color: COLORS.greyscale900
  },
  moreIcon: {
    height: 24,
    width: 24,
    tintColor: COLORS.greyscale900
  },
  card: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    padding: 12,
    backgroundColor: COLORS.white
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  sectionTitle: {
    fontSize: 14,
    color: COLORS.greyscale900,
    fontFamily: 'semiBold'
  },
  rangeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F7F7F7',
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingHorizontal: 12,
    height: 34,
    borderRadius: 17
  },
  rangeText: {
    fontSize: 13,
    color: COLORS.greyscale900
  },
  hr: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E6E6E6',
    marginVertical: 8
  },
  row2: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12
  },
  sparkCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    padding: 12,
    backgroundColor: COLORS.white
  },
  sparkTitle: {
    fontSize: 12,
    color: '#6A6A6A'
  },
  sparkTotal: {
    marginVertical: 4,
    fontSize: 22,
    fontFamily: 'bold',
    color: COLORS.greyscale900
  },
  statsCard: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    padding: 12,
    backgroundColor: COLORS.white
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  statCell: {
    width: '32%',
    alignItems: 'center'
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'bold',
    color: COLORS.greyscale900
  },
  statLabel: {
    marginTop: 2,
    fontSize: 12,
    color: '#6A6A6A'
  },
  // dropdown menu styles
  menuBackdrop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  },
  menuWrap: {
    position: 'absolute',
    right: 16,
    top: 150,
    width: 220,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  menuText: {
    fontSize: 14,
    color: COLORS.greyscale900
  },
})

export default InsightsScreen