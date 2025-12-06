import { Feather } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BREAKPOINTS = {
  tablet: 768,
  tabletWide: 962,
  largeTablet: 1280,
};

type FeatherName = React.ComponentProps<typeof Feather>["name"];

const featureCards: { title: string; description: string; icon: FeatherName }[] = [
  {
    title: "Dashboard",
    description: "Ringkasan singkat performa bisnis Anda.",
    icon: "bar-chart-2",
  },
  {
    title: "Calendar",
    description: "Atur jadwal meeting dan to-do secara terstruktur.",
    icon: "calendar",
  },
  {
    title: "Tasks",
    description: "Lacak progres tugas tim secara real-time.",
    icon: "check-square",
  },
  {
    title: "Messages",
    description: "Komunikasi cepat antar anggota tim.",
    icon: "message-circle",
  },
];

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const isTablet = width >= BREAKPOINTS.tablet;
  const isTabletWide = width >= BREAKPOINTS.tabletWide;
  const isLargeTablet = width >= BREAKPOINTS.largeTablet;

  const cardGridStyle = isLandscape && isTablet
    ? styles.cardGridLandscape
    : isLargeTablet
    ? styles.cardGridLargeTablet
    : isTabletWide
    ? styles.cardGridTabletWide
    : isTablet
    ? styles.cardGridTablet
    : styles.cardGridMobile;
  const cardStyle = isLargeTablet
    ? styles.cardLargeTablet
    : isTabletWide
    ? styles.cardTabletWide
    : isTablet
    ? styles.cardTablet
    : styles.cardMobile;

  const iconSize = isLargeTablet
    ? 32
    : isTabletWide
    ? 28
    : isTablet
    ? 24
    : 20;
  const viewLabel = isLandscape
  ? "Landscape"
  : isLargeTablet
  ? "Large Tablet"
  : isTabletWide
  ? "Tablet Wide"
  : isTablet
  ? "Tablet"
  : "Mobile";
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          isTablet ? styles.containerTablet : styles.containerMobile,
        ]}
      >
        <View style={[
          styles.hero,
          isLandscape ? styles.heroLandscape : isTablet ? styles.heroTablet : styles.heroMobile
        ]}>
          <Text style={styles.overline}>{viewLabel} View</Text>
          <Text style={styles.title}>Dashboard Responsive</Text>
          <Text style={styles.subtitle}>
            Contoh layout yang otomatis menyesuaikan tampilan tablet & ponsel.
          </Text>

        </View>
        

        <View
          style={[
            styles.cardGrid,
            cardGridStyle,
          ]}

        >
          {featureCards.map((card) => (
            <View key={card.title} style={[styles.card, cardStyle]}>
              <Feather
                name={card.icon}
                size={iconSize}
                color="#8AB4FF"
                style={styles.cardIcon}
              />
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDesc}>{card.description}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  container: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  containerMobile: {
    alignItems: "stretch",
  },
  containerTablet: {
    maxWidth: 960,
    alignSelf: "center",
  },
  hero: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: "#111C33",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },
  heroMobile: {
    alignItems: "flex-start",
  },
  heroTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
  },
  heroLandscape: { flexDirection: "row", alignItems: "center", gap: 32 },
  overline: {
    color: "#8AB4FF",
    letterSpacing: 1,
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#B8C6E3",
    fontSize: 16,
    marginTop: 8,
  },
  cardGrid: {
    flexWrap: "wrap",
  },
  cardGridMobile: {
    flexDirection: "column",
    gap: 12,
  },
  cardGridTablet: {
    flexDirection: "row",
    gap: 16,
    justifyContent: "space-between",
  },
  cardGridTabletWide: {
    flexDirection: "row",
    gap: 20,
    justifyContent: "space-between",
  },
  cardGridLargeTablet: {
    flexDirection: "row",
    gap: 24,
    justifyContent: "space-between",
  },
  cardGridLandscape: { flexDirection: "row", gap: 20, justifyContent: "space-around" },
  card: {
    flexGrow: 1,
    borderRadius: 20,
    padding: 20,
    backgroundColor: "#162544",
  },
  cardIcon: {
    marginBottom: 12,
  },
  cardMobile: {
    width: "100%",
  },
  cardTablet: {
    width: "48%",
  },
  cardTabletWide: {
    width: "31%",
  },
  cardLargeTablet: {
    width: "23%",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardDesc: {
    color: "#B8C6E3",
    fontSize: 14,
    lineHeight: 20,
  },
});
