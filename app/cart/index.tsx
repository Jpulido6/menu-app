import { AppButton } from "@/components/AppButton";
import { colors } from "@/src/theme/color";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Receipt } from "lucide-react-native/icons";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useCartStore } from "../../src/store/cart.store";
import { radius } from "../../src/theme/radius";
import { spacing } from "../../src/theme/spacing";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const inc = useCartStore((s) => s.inc);
  const dec = useCartStore((s) => s.dec);
  const remove = useCartStore((s) => s.remove);
  const subtotal = useCartStore((s) => s.subtotal());

  const delivery = items.length ? 2.5 : 0;
  const total = subtotal + delivery;

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={20} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>Mis Productos ({items.length})</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: spacing.xl,
          paddingBottom: 130,
          gap: 12,
        }}
      >
        {items.map((it) => (
          <View key={it.id} style={styles.itemCard}>
            <Image source={{ uri: it.image }} style={styles.itemImg} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ fontWeight: "900", color: colors.text }}>
                {it.name}
              </Text>
              <Text style={{ color: colors.muted }}>
                {it.variant ?? "Medium"}
              </Text>
              <Text style={{ fontWeight: "900", color: colors.primaryDark }}>
                ${it.price.toFixed(2)}
              </Text>
            </View>

            <View style={{ alignItems: "flex-end", gap: 10 }}>
              <Pressable onPress={() => remove(it.id)}>
                <Ionicons name="trash-outline" size={18} color={colors.muted} />
              </Pressable>

              <View style={styles.stepper}>
                <Pressable onPress={() => dec(it.id)} style={styles.stepBtn}>
                  <Ionicons name="remove" size={16} color={colors.text} />
                </Pressable>
                <Text style={{ fontWeight: "900" }}>{it.qty}</Text>
                <Pressable
                  onPress={() => inc(it.id)}
                  style={[styles.stepBtn, { backgroundColor: colors.primary }]}
                >
                  <Ionicons name="add" size={16} color={colors.black} />
                </Pressable>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.summary}>
          <View style={styles.summaryHeader}>
            <Receipt size={24} color={colors.text} />
            <Text style={styles.summaryTitle}>Resumen de la orden</Text>
          </View>
          <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
          <Row label="Domicilio" value={`$${delivery.toFixed(2)}`} />
          <View style={styles.line} />
          <Row label="Total" value={`$${total.toFixed(2)}`} bold />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <AppButton title={`Total: $${total.toFixed(2)}`} onPress={() => {}} />
      </View>
    </View>
  );
}

function Row({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ color: colors.muted, fontWeight: bold ? "900" : "700" }}>
        {label}
      </Text>
      <Text style={{ color: colors.text, fontWeight: bold ? "900" : "800" }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 60 },
  topBar: {
    paddingHorizontal: spacing.xl,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    color: colors.text,
  },
  itemCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  itemImg: { width: 56, height: 56, borderRadius: 16, backgroundColor: "#EEE" },
  stepper: { flexDirection: "row", alignItems: "center", gap: 10 },
  stepBtn: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.line,
  },
  summary: {
    marginTop: 10,
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 10,
  },
  summaryTitle: { fontWeight: "900", color: colors.text, marginBottom: 2 },
  line: { height: 1, backgroundColor: colors.line, marginVertical: 4 },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.xl,
    backgroundColor: "#FFFFFFEE",
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
