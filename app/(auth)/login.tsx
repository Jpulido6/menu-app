import { AppButton } from "@/components/AppButton";
import { colors } from "@/src/theme/color";
import { router } from "expo-router";
import { ArrowRight } from "lucide-react-native/icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useSessionStore } from "../../src/store/session.store";
import { radius } from "../../src/theme/radius";
import { spacing } from "../../src/theme/spacing";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const login = useSessionStore((s) => s.login);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido!</Text>
      <Text style={styles.subtitle}>
        Ingredientes frescos, entregados a tu puerta.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Correo Electronico</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="jane@example.com"
          style={styles.input}
        />

        <View style={{ height: 12 }} />

        <View style={styles.rowBetween}>
          <Text style={styles.label}>Contraseña</Text>
          <Text style={styles.link}>Olvidaste tu contraseña?</Text>
        </View>
        <TextInput
          value={pass}
          onChangeText={setPass}
          placeholder="Contraseña"
          secureTextEntry
          style={styles.input}
        />

        <View style={{ height: 16 }} />
        <AppButton
          title="Iniciar Sesión"
          onPress={() => {
            login();
            router.replace("/(tabs)/" as any);
          }}
          rightIcon={<ArrowRight size={20} color={colors.black} />}
        />

        <Pressable
          //   onPress={() => router.push("/(auth)/signup")}
          style={{ marginTop: 14 }}
        >
          <Text style={styles.bottomText}>
            No tienes una cuenta? <Text style={styles.link}>Registrarse</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: 80,
    paddingHorizontal: spacing.xl,
  },
  title: { fontSize: 30, fontWeight: "900", color: colors.text },
  subtitle: { color: colors.muted, marginTop: 6, marginBottom: 18 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 6,
  },
  label: { fontWeight: "800", color: colors.text },
  input: {
    backgroundColor: "#F3F4F6",
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  link: { color: colors.primaryDark, fontWeight: "800" },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bottomText: { textAlign: "center", color: colors.muted, fontWeight: "600" },
});
