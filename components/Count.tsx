import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/src/theme/color";

interface CountProps {
  count: number;
  onAdd: () => void;
  onRemove: () => void;
}

export default function Count({ count, onAdd, onRemove }: CountProps) {
  return (
    <View style={styles.btnsContainer}>
      <Pressable onPress={onRemove} style={styles.btnSmall}>
        <Text>-</Text>
      </Pressable>
      <Text style={styles.text}>{count}</Text>
      <Pressable onPress={onAdd} style={[styles.btnSmall, styles.btnSmallPlus]}>
        <Text>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  btnsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    minWidth: 20,
    textAlign: "center",
  },
  btnSmall: {
    paddingHorizontal: 0,
    width: 40,
    height: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
  },
  btnSmallPlus: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});
