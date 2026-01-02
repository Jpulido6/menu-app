import { AppButton } from "@/components/AppButton";
import { colors } from "@/src/theme/color";
import { router } from "expo-router";
import { ArrowRight } from "lucide-react-native/icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { radius } from "../../src/theme/radius";
import { spacing } from "../../src/theme/spacing";

export default function Onboarding() {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.brand}>Frutopping</Text>
        <Pressable onPress={() => router.replace("/(auth)/login")}>
          <Text style={styles.skip}>Saltar</Text>
        </Pressable>
      </View>

      <View style={styles.heroCard}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
          }}
          style={styles.heroImg}
        />
      </View>

      <View style={{ paddingHorizontal: spacing.xl, gap: 10 }}>
        <Text style={styles.title}>
          Taste the <Text style={{ color: colors.primaryDark }}>Freshness</Text>
        </Text>
        <Text style={styles.subtitle}>
          Order delicious custom fruit bowls or smoothies delivered right to
          your door.
        </Text>

        <AppButton
          title="Empezar"
          rightIcon={<ArrowRight size={20} color={colors.black} />}
          onPress={() => router.replace("/(auth)/login")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 52, gap: 18 },
  topRow: {
    paddingHorizontal: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  brand: { fontWeight: "900", fontSize: 18, color: colors.text },
  skip: { color: colors.muted, fontWeight: "700" },
  heroCard: {
    marginHorizontal: spacing.xl,
    borderRadius: radius.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  heroImg: { width: "100%", height: 360 },
  title: { fontSize: 32, fontWeight: "900", color: colors.text },
  subtitle: { color: colors.muted, lineHeight: 20 },
});
