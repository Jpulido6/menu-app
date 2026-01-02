import { colors } from "@/src/theme/color";
import { radius } from "@/src/theme/radius";
import { spacing } from "@/src/theme/spacing";
import React from "react";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

export function AppButton({
  title,
  onPress,
  style,
  rightIcon,
  outline,
}: {
  title: string;
  onPress?: () => void;
  style?: ViewStyle;
  rightIcon?: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.btn, style, outline && styles.btnOutline]}
    >
      <Text style={styles.text}>{title}</Text>
      {rightIcon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  text: { color: colors.black, fontWeight: "800", fontSize: 16 },
  btnOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.primary,
  },
});
