import { COLORS, illustrations, SIZES } from "@/constants";
import { useTheme } from "@/theme/ThemeProvider";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Path } from "react-native-svg";

const { width, height } = Dimensions.get("window");
const BG_HEIGHT = height * 0.60;

interface Slide {
  key: string;
  title: string;
  subtitle: string;
  cta: string;
  image: any;
  darkImage?: any;
}

const SLIDES: Slide[] = [
  {
    key: "send",
    title: "Send Money Across Borders with Ease",
    subtitle:
      "Say goodbye to costly fees and complicated processes. Let's get started on simplifying your international transactions!",
    cta: "Continue",
    image: illustrations.onboarding1,
    darkImage: illustrations.onboarding1Dark
  },
  {
    key: "safe",
    title: "Safe and Secure Transactions",
    subtitle:
      "Your financial data is encrypted and stored securely, ensuring that your money is in safe hands.",
    cta: "Continue",
    image: illustrations.onboarding2,
    darkImage: illustrations.onboarding2Dark
  },
  {
    key: "manage",
    title: "Manage and Track Your Money in One Place",
    subtitle:
      "Need to send money urgently? No problem! With Mannitoks, you can transfer funds quickly and conveniently, even on the go.",
    cta: "Get Started",
    image: illustrations.onboarding3,
    darkImage: illustrations.onboarding3Dark
  },
];

interface Props {
  onDone?: () => void;
  onSkip?: () => void;
}

const DOT_SIZE = 8;
// equal widths for Skip & Continue (padding 24 each side + 16 gap)
const H_PADDING = 24;
const BETWEEN_GAP = 16;
const HALF_BTN_WIDTH = (width - H_PADDING * 2 - BETWEEN_GAP) / 2;

// arc constants
const ARC_H = 96;    // height of the SVG container
const ARC_PEAK = 56; // how high the arc scoops upward in the middle

type Nav = {
  navigate: (value: string) => void
}

export default function Walkthrough({ onDone, onSkip }: Props) {
  const [index, setIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const listRef = useRef<FlatList<Slide>>(null);
  const { navigate } = useNavigation<Nav>();
  const { colors, dark } = useTheme();

  const handleContinue = () => {
    if (index < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    } else {
      onDone?.();
    }
  };

  const handleSkip = () => {
    if (onSkip) return onSkip();
    listRef.current?.scrollToIndex({ index: SLIDES.length - 1, animated: true });
  };

  const renderItem = ({ item }: { item: Slide }) => {
    const isLast = item.key === SLIDES[SLIDES.length - 1].key;

    return (
      <View style={{ width }}>
        <View style={{ height: BG_HEIGHT }}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />

          {/* Center mockup */}
          <View style={styles.mockWrap}>
            <Image source={dark ? item.darkImage : item.image} resizeMode="contain" style={styles.mockImage} />
          </View>

          {/* Inverted arc */}
          <View style={styles.arcWrap}>
            <Svg width={width} height={ARC_H}>
              <Path
                d={`M 0 0 Q ${width / 2} ${ARC_PEAK} ${width} 0 L ${width} ${ARC_H} L 0 ${ARC_H} Z`}
                fill={dark ? COLORS.dark1 : "#fff"}
              />
            </Svg>
          </View>
        </View>

        {/* Content card */}
        <View style={[styles.card, { backgroundColor: colors.background }]}>
          <Text style={[styles.title, { color: dark ? COLORS.white : "#1E1E1E" }]}>{item.title}</Text>
          <Text style={[styles.subtitle, { color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>{item.subtitle}</Text>

          {/* Dots */}
          <View style={styles.dotsRow}>
            {SLIDES.map((_, i) => {
              const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
              const animated = scrollX.interpolate({
                inputRange,
                outputRange: [0.4, 1, 0.4],
                extrapolate: "clamp",
              });
              return <Animated.View key={i} style={[styles.dot, {
                opacity: animated,
                backgroundColor: dark ? COLORS.white : COLORS.black3,
              }]} />;
            })}
          </View>

          {/* Buttons */}
          {isLast ? (
            <View style={styles.actionsLast}>
              <TouchableOpacity
                style={styles.primaryFull}
                onPress={() => navigate("welcome")}
                activeOpacity={0.9}
              >
                <Text style={styles.primaryText}>Let&apos;s Get Started</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.actions}>
              <TouchableOpacity style={[styles.ghostBtn, {
                backgroundColor: "transparent",
                borderColor: COLORS.primary
              }]} onPress={handleSkip}>
                <Text style={[styles.ghostText, {
                  color: dark ? COLORS.white : COLORS.black3
                }]}>Skip</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.primaryBtn} onPress={handleContinue} activeOpacity={0.9}>
                <Text style={styles.primaryText}>Continue</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" />
      <Animated.FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(it) => it.key}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(i);
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  // --- Top mock + arc
  mockWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: -20,
    top: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  mockImage: {
    width: SIZES.width * 0.8,
    height: SIZES.height * 0.8,
    marginTop: 200,
  },
  arcWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: -1,
  },
  // --- Card
  card: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    lineHeight: 34,
    fontFamily: "bold",
    textAlign: "center",
    color: "#1E1E1E",
    marginTop: 8,
    marginBottom: 16
  },
  subtitle: {
    marginTop: 12,
    fontSize: 15,
    fontFamily: "regular",
    textAlign: "center",
    color: COLORS.grayscale700,
    marginVertical: 32
  },
  // --- Dots
  dotsRow: {
    flexDirection: "row",
    alignSelf: "center",
    gap: 8,
    marginTop: 18,
    marginBottom: 6,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: COLORS.black3,
  },
  // --- Buttons (first two slides)
  actions: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: BETWEEN_GAP,
  },
  ghostBtn: {
    height: 52,
    width: HALF_BTN_WIDTH,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.tansparentPrimary,
  },
  ghostText: {
    color: COLORS.black3,
    fontFamily: "bold",
    fontSize: 16,
  },
  primaryBtn: {
    height: 52,
    width: HALF_BTN_WIDTH,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
  },
  // --- Last slide single full-width button
  actionsLast: {
    marginTop: 14,
    paddingHorizontal: 16,
  },
  primaryFull: {
    height: 52,
    width: width - 32,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    alignSelf: "center",
  },
  primaryText: {
    color: COLORS.black3,
    fontFamily: "bold",
    fontSize: 16,
  },
});