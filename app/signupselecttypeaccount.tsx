import { COLORS } from "@/constants";
import { useTheme } from "@/theme/ThemeProvider";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  /** Optional callback if you want to handle selection from a parent */
  onSelect?: (type: "personal" | "business") => void;
  /** Progress value between 0 and 1 for the step indicator */
  progress?: number;
};

const AccountTypeScreen: React.FC<Props> = ({ onSelect, progress = 0.25 }) => {
  const nav = useNavigation<any>();
  const { colors, dark } = useTheme();

  const handleSelect = (type: "personal" | "business") => {
    onSelect?.(type);
    // If you're using React Navigation, push or navigate here:
    nav.navigate("signupfullname", { type });
  };

  const OptionRow = ({
    icon,
    title,
    description,
    onPress,
  }: {
    icon: React.ReactNode;
    title: string;
    description: string;
    onPress?: () => void;
  }) => {
    return (
      <TouchableOpacity style={[styles.row, {
        backgroundColor: dark ? COLORS.dark1 : "#FFFFFF",
        borderColor: dark ? COLORS.dark1 : "#E5E7EB",
      }]} onPress={onPress} activeOpacity={0.8}>
        <View style={[styles.leadingIcon, {
          backgroundColor: dark ? COLORS.dark1 : "#F7FAF7",
        }]}>{icon}</View>
        <View style={styles.rowContent}>
          <Text style={[styles.rowTitle, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.rowDesc, { color: dark ? COLORS.grayscale400 : COLORS.grayscale700 }]}>{description}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={dark ? COLORS.grayscale400 : "#6B7280"} />
      </TouchableOpacity>
    );
  };


  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" />
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => (nav.canGoBack() ? nav.goBack() : null)}
          activeOpacity={0.7}
        >
          <Feather name="arrow-left" size={22} color={dark ? COLORS.white : COLORS.greyscale900} />
        </TouchableOpacity>

        <View style={[styles.progressTrack, {
          backgroundColor: dark ? COLORS.dark3 : "#E5E7EB",
        }]}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        {/* Spacer to balance the back button */}
        <View style={{ width: 22 }} />
      </View>
      {/* Title */}
      <View style={styles.header}>
        <Text style={[styles.title, {
          color: dark ? COLORS.white : "#0A0A0A",
        }]}>What kind of account do you want to open? 💳</Text>
      </View>
      <Text style={[styles.subtitle, {
        color: dark ? COLORS.grayscale400 : COLORS.grayscale700,
      }]}>
        You can always add another account later.
      </Text>
      {/* Options */}
      <View style={styles.list}>
        <OptionRow
          icon={<Ionicons name="person-circle-outline" size={22} color={dark ? "#E8ECE6" : "#0D4D1D"} />}
          title="Personal Account"
          description="Shop, send and receive money around the world at lower costs."
          onPress={() => handleSelect("personal")}
        />
        <OptionRow
          icon={<Ionicons name="briefcase-outline" size={22} color={dark ? "#E8ECE6" : "#0D4D1D"} />}
          title="Business Account"
          description="Grow your business with more advanced features."
          onPress={() => handleSelect("business")}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  backButton: {
    height: 36,
    width: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    marginHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#E5E7EB",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#8BE37A", // soft green
    borderRadius: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    marginTop: 18,
  },
  title: {
    flex: 1,
    fontSize: 28,
    lineHeight: 34,
    fontFamily: "bold",
    color: "#0A0A0A",
  },
  cardEmoji: {
    fontSize: 20,
    marginLeft: 8,
    marginTop: 6,
  },
  subtitle: {
    color: COLORS.grayscale700,
    fontSize: 15,
    marginTop: 10,
    paddingHorizontal: 20,
    fontFamily: "regular"
  },
  list: {
    marginTop: 22,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
    marginBottom: 12,
  },
  leadingIcon: {
    height: 40,
    width: 40,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: "#F7FAF7",
  },
  rowContent: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontFamily: "bold",
    color: COLORS.black3,
  },
  rowDesc: {
    fontSize: 13.5,
    color: COLORS.grayscale700,
    marginTop: 4,
    fontFamily: "regular"
  },
});

export default AccountTypeScreen;
