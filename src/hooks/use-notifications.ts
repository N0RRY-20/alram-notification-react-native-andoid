import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const CHANNEL_PREFIX = "alarm-channel";

// Setup notification channel untuk Android 8+ (1 channel per sound)
export async function setupNotificationChannel() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(`${CHANNEL_PREFIX}-bell`, {
      name: "Alarm - Bell",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      sound: "bell.mp3",
    });
    await Notifications.setNotificationChannelAsync(`${CHANNEL_PREFIX}-fajr`, {
      name: "Alarm - Fajr",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      sound: "fajr_128_44.mp3",
    });
  }
}

function getChannelId(sound: string): string {
  if (sound === "fajr_128_44.mp3") return `${CHANNEL_PREFIX}-fajr`;
  return `${CHANNEL_PREFIX}-bell`;
}

// Minta izin notifikasi
export async function requestNotificationPermissions() {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === "granted";
}

// Helper: hitung next occurrence dari jam HH:mm
function getNextAlarmDate(time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);
  const now = new Date();
  const next = new Date();
  next.setHours(hours, minutes, 0, 0);

  // Kalau waktu sudah lewat hari ini, jadwalkan besok
  if (next <= now) {
    next.setDate(next.getDate() + 1);
  }
  return next;
}

// Schedule alarm notification (exact one-time, reschedule otomatis via _layout)
export async function scheduleAlarmNotification(
  alarmId: string,
  time: string, // "HH:mm"
  label: string,
  sound: string = "bell.mp3",
): Promise<string> {
  const nextDate = getNextAlarmDate(time);

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: "⏰ Alarm!",
      body: label || "Wake up!",
      sound: sound,
      data: { alarmId, time, label, sound },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: nextDate,
      channelId: getChannelId(sound),
    },
  });

  return notificationId;
}

// Cancel alarm notification
export async function cancelAlarmNotification(notificationId: string) {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}

// Cancel semua notification
export async function cancelAllAlarmNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
