import { colors } from "@/src/theme/color";
import { radius } from "@/src/theme/radius";
import { spacing } from "@/src/theme/spacing";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export function ProductCard({
  title,
  price,
  image,
  rating,
  onPress,
  onAdd,
}: {
  title: string;
  price: number;
  image: string;
  rating: number;
  onPress?: () => void;
  onAdd?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: image }} style={styles.img} />
      <View style={{ padding: spacing.md, gap: 6 }}>
        <View style={styles.rowBetween}>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <View style={styles.rowBetween}>
          <Text style={styles.price}>${price.toFixed(2)}</Text>
          <Pressable onPress={onAdd} style={styles.addBtn}>
            <Ionicons name="add" size={18} color={colors.black} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    overflow: "hidden",
    width: 170,
    borderWidth: 1,
    borderColor: colors.line,
  },
  img: { width: "100%", height: 120 },
  title: { fontWeight: "800", color: colors.text },
  price: { fontWeight: "800", color: colors.primaryDark },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  rating: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { fontWeight: "700", color: colors.text, fontSize: 12 },
});
