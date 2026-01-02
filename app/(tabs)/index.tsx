import { ProductCard } from "@/components/ProductCard";
import { products, tags } from "@/src/data/productos";
import { colors } from "@/src/theme/color";
import { spacing } from "@/src/theme/spacing";
import { router } from "expo-router";
import { ShoppingBag } from "lucide-react-native/icons";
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

export default function Home() {
  const add = useCartStore((s) => s.add);
  const [selectedTag, setSelectedTag] = React.useState(tags[0]);

  // console.log(tags);

  const productosFiltrados = products.filter((p) =>
    selectedTag === "Todos" ? true : p.tags.includes(selectedTag)
  );

  const TAGS = ["Todos", ...tags];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.hi}>Buenos días!</Text>
          <Text style={styles.sub}>¿Qué estás buscando hoy?</Text>
        </View>

        <Pressable onPress={() => router.push("/cart" as any)}>
          {/* <Text style={styles.cartLink}>Cart</Text> */}
          <ShoppingBag size={24} color="black" />
        </Pressable>
      </View>

      {/* <View style={styles.searchBox}>
        <TextInput
          placeholder="Search bowls, smoothies..."
          style={{ flex: 1 }}
        />
      </View> */}

      <View style={styles.tagContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: spacing.lg,
            gap: spacing.sm,
          }}
          style={{ marginVertical: spacing.md }}
        >
          {TAGS.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <Pressable
                key={tag}
                onPress={() => setSelectedTag(tag)}
                style={[
                  styles.tag,
                  isActive && {
                    backgroundColor: colors.primary,
                    borderColor: colors.primary,
                  },
                ]}
              >
                <Text
                  style={[styles.tagText, isActive && { color: colors.text }]}
                >
                  {tag}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 24, marginTop: spacing.md }}
      >
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Lo mas pedido</Text>
          <Text style={styles.seeAll}>Ver todo</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: spacing.xl, gap: 14 }}
        >
          {products.map((p) => (
            <ProductCard
              key={p.id}
              title={p.name}
              price={p.price}
              image={p.image}
              rating={p.rating}
              onPress={() => router.push(`/producto/${p.id}` as any)}
              onAdd={() =>
                add({ id: p.id, name: p.name, price: p.price, image: p.image })
              }
            />
          ))}
        </ScrollView>

        <View style={{ height: 20 }} />
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Fresh Menu</Text>
        </View>

        <View style={{ paddingHorizontal: spacing.xl, gap: 12, marginTop: 8 }}>
          {productosFiltrados.map((p) => (
            <Pressable
              key={p.id}
              style={styles.rowItem}
              onPress={() => router.push(`/producto/${p.id}` as any)}
            >
              <Image source={{ uri: p.image }} style={styles.image} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "900", color: colors.text }}>
                  {p.name}
                </Text>
                <Text style={{ color: colors.muted }} numberOfLines={1}>
                  {p.desc}
                </Text>
              </View>
              <Text style={{ fontWeight: "900", color: colors.primaryDark }}>
                ${p.price.toFixed(2)}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 60 },
  header: {
    paddingHorizontal: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  hi: { fontSize: 22, fontWeight: "900", color: colors.text },
  sub: { color: colors.muted, marginTop: 2 },
  cartLink: { fontWeight: "900", color: colors.primaryDark },
  searchBox: {
    marginTop: 14,
    marginHorizontal: spacing.xl,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.line,
  },
  sectionRow: {
    paddingHorizontal: spacing.xl,
    marginTop: 18,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionTitle: { fontWeight: "900", color: colors.text, fontSize: 16 },
  seeAll: { color: colors.primaryDark, fontWeight: "800" },
  rowItem: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  tag: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  tagText: { fontWeight: "900", color: colors.text },
  image: {
    width: 60,
    height: 60,
    borderRadius: 18,
  },
  tagContainer: {
    height: 90,
  },
});
