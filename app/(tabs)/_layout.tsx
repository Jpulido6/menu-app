import { Tabs } from "expo-router";
import React from "react";

import { useColorScheme } from "@/components/useColorScheme";
import Colors from "@/constants/Colors";
import * as icons from "lucide-react-native/icons";

interface IconProps {
  name: keyof typeof icons;
  color?: string;
  size?: number;
}

function TabBarIcon({ name, color, size }: IconProps) {
  const LucideIcon = icons[name];
  return <LucideIcon size={size} color={color} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? "light"].text,
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: false,
        // tabBarStyle: {
        //   backgroundColor: Colors[colorScheme ?? "light"].background,
        // },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabBarIcon name="House" color={color} />,
        }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{
          title: "Favoritos",
          tabBarIcon: ({ color }) => <TabBarIcon name="Heart" color={color} />,
        }}
      />
      <Tabs.Screen
        name="ordenes"
        options={{
          title: "Ordenes",
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="ReceiptText" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => <TabBarIcon name="User" color={color} />,
        }}
      />
    </Tabs>
  );
}
