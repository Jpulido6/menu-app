import { AppButton } from "@/components/AppButton";
import Count from "@/components/Count";
import { products } from "@/src/data/productos";
import { useFavoriteStore } from "@/src/store/favorito.store";
import { colors } from "@/src/theme/color";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useCartStore } from "../../src/store/cart.store";
import { spacing } from "../../src/theme/spacing";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = useMemo(() => products.find((x) => x.id === id), [id]);
  const add = useCartStore((s) => s.add);

  const addFavorite = useFavoriteStore((s) => s.addFavorite);
  const removeFavorite = useFavoriteStore((s) => s.removeFavorite);
  const favorites = useFavoriteStore((s) => s.favorites);

  const [size, setSize] = useState<"Pequeño" | "Mediano" | "Grande">("Mediano");

  const [count, setCount] = useState(1);

  const aumentar = () => setCount(count + 1);
  const disminuir = () => {
    if (count > 1) setCount(count - 1);
  };

  const isFavorite = useMemo(() => {
    if (!p) return false;
    return favorites.includes(p.id);
  }, [p, favorites]);

  const toggleFavorite = () => {
    if (!p) return;
    if (isFavorite) {
      removeFavorite(p.id);
    } else {
      addFavorite(p.id);
    }
  };

  const total = useMemo(() => {
    if (!p) return 0;

    return p.price + (size === "Grande" ? 0.5 : 0);
  }, [size, p]);

  if (!p) return null;

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="chevron-back" size={20} color={colors.text} />
        </Pressable>
        <Pressable style={styles.iconBtn} onPress={toggleFavorite}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={20}
            color={isFavorite ? colors.primary : colors.text}
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <Image source={{ uri: p.image }} style={styles.hero} />

        <View style={styles.content}>
          <View style={styles.rowBetween}>
            <Text style={styles.title}>{p.name}</Text>
            <Text style={styles.price}>${p.price.toFixed(2)}</Text>
          </View>

          <Text style={styles.meta}>
            ⭐ {p.rating.toFixed(1)} · {p.eta}
          </Text>
          <Text style={styles.desc}>{p.desc}</Text>

          <Text style={styles.h2}>Tamaño</Text>
          <View style={styles.sizeRow}>
            {(["Pequeño", "Mediano", "Grande"] as const).map((s) => (
              <Pressable
                key={s}
                onPress={() => setSize(s)}
                style={[styles.sizeCard, size === s && styles.sizeCardActive]}
              >
                <Text style={{ fontSize: 40, fontWeight: "900" }}>🥤</Text>
                <Text
                  style={[styles.sizeText, size === s && styles.sizeTextActive]}
                >
                  {s}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "400",
                    color: colors.muted,
                    marginTop: 4,
                  }}
                >
                  {s === "Pequeño" ? "12oz" : s === "Mediano" ? "16oz" : "20oz"}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.h2}>
            Agregar Toppings{" "}
            <Text style={{ color: colors.muted, fontSize: 12 }}>
              (opcional)
            </Text>
          </Text>

          <View style={styles.toppingRow}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "900" }}>Chia Seeds</Text>
              <Text style={{ color: colors.muted }}>Crunchy superfood</Text>
            </View>
            <Text style={{ fontWeight: "900" }}>+$0.50</Text>
          </View>

          <View style={styles.toppingRow}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "900" }}>Honey Drizzle</Text>
              <Text style={{ color: colors.muted }}>Organic sweet honey</Text>
            </View>
            <Text style={{ fontWeight: "900" }}>+$0.75</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Count count={count} onAdd={aumentar} onRemove={disminuir} />

        <AppButton
          title={`Agregar al carrito ${total.toFixed(2)}`}
          onPress={() => {
            add({
              id: p.id,
              name: p.name,
              price: p.price,
              image: p.image,
              variant: size,
            });
            router.push("/cart" as any);
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    position: "absolute",
    zIndex: 10,
    top: 55,
    left: spacing.xl,
    right: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: "#FFFFFFCC",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.line,
  },
  hero: { width: "100%", height: 360 },
  content: { padding: spacing.xl, gap: 10 },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 14,
  },
  title: { flex: 1, fontSize: 22, fontWeight: "900", color: colors.text },
  price: { fontSize: 18, fontWeight: "900", color: colors.primaryDark },
  meta: { color: colors.muted, fontWeight: "700" },
  desc: { color: colors.muted, lineHeight: 20 },
  h2: { marginTop: 10, fontWeight: "900", color: colors.text },
  sizeRow: { flexDirection: "row", gap: 10 },
  sizeCard: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
  },
  sizeCardActive: { borderColor: colors.primaryDark, borderWidth: 2 },
  sizeText: { fontWeight: "900", color: colors.text },
  sizeTextActive: { color: colors.primaryDark },
  toppingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: spacing.md,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
  },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.xl,
    backgroundColor: "#FFFFFFEE",
    borderTopWidth: 1,
    borderTopColor: colors.line,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btnsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
