import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  requestNotificationPermissions,
  setupNotificationChannel,
} from "@/hooks/use-notifications";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import { useEffect } from "react";

// Agar notifikasi tampil saat app sedang terbuka
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === "dark" ? "dark" : "light"];

  useEffect(() => {
    async function init() {
      await setupNotificationChannel();
      await requestNotificationPermissions();
    }
    init();
  }, []);

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: "bold",
        },
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Alarms",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
