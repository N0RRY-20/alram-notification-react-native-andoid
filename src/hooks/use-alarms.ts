import {
  cancelAlarmNotification,
  scheduleAlarmNotification,
} from "@/hooks/use-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export interface Alarm {
  id: string;
  time: string; // Format: "HH:mm"
  label: string;
  enabled: boolean;
  days: string[]; // Hari: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
  sound: string; // Nama file sound: 'bell.mp3' | 'fajr_128_44.mp3'
  notificationId?: string; // ID notifikasi yang terjadwal
}

export const ALARM_SOUNDS = [
  { label: "Bell", value: "bell.mp3" },
  { label: "Fajr", value: "fajr_128_44.mp3" },
];

const ALARM_STORAGE_KEY = "alarms";

export const useAlarms = () => {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [loading, setLoading] = useState(true);

  // Load alarms dari storage saat mount
  useEffect(() => {
    loadAlarms();
  }, []);

  // Load semua alarms
  const loadAlarms = async () => {
    try {
      setLoading(true);
      const data = await AsyncStorage.getItem(ALARM_STORAGE_KEY);
      if (data) {
        setAlarms(JSON.parse(data));
      }
    } catch (error) {
      console.error("Failed to load alarms:", error);
    } finally {
      setLoading(false);
    }
  };

  // Save alarms ke storage
  const saveAlarms = async (newAlarms: Alarm[]) => {
    try {
      await AsyncStorage.setItem(ALARM_STORAGE_KEY, JSON.stringify(newAlarms));
      setAlarms(newAlarms);
    } catch (error) {
      console.error("Failed to save alarms:", error);
    }
  };

  // Tambah alarm baru + schedule notification
  const addAlarm = async (alarm: Omit<Alarm, "id">) => {
    let notificationId: string | undefined;

    if (alarm.enabled) {
      try {
        notificationId = await scheduleAlarmNotification(
          Date.now().toString(),
          alarm.time,
          alarm.label,
          alarm.sound,
        );
      } catch (e) {
        console.error("Failed to schedule notification:", e);
      }
    }

    const newAlarm: Alarm = {
      ...alarm,
      id: Date.now().toString(),
      notificationId,
    };
    const updated = [...alarms, newAlarm];
    await saveAlarms(updated);
    return newAlarm;
  };

  // Update alarm
  const updateAlarm = async (id: string, updates: Partial<Alarm>) => {
    const updated = alarms.map((alarm) =>
      alarm.id === id ? { ...alarm, ...updates } : alarm,
    );
    await saveAlarms(updated);
  };

  // Hapus alarm + cancel notification
  const deleteAlarm = async (id: string) => {
    const alarm = alarms.find((a) => a.id === id);
    if (alarm?.notificationId) {
      try {
        await cancelAlarmNotification(alarm.notificationId);
      } catch (e) {
        console.error("Failed to cancel notification:", e);
      }
    }
    const updated = alarms.filter((a) => a.id !== id);
    await saveAlarms(updated);
  };

  // Toggle alarm on/off + schedule/cancel notification
  const toggleAlarm = async (id: string) => {
    const alarm = alarms.find((a) => a.id === id);
    if (!alarm) return;

    let notificationId = alarm.notificationId;

    if (alarm.enabled) {
      // Matikan: cancel notification
      if (notificationId) {
        try {
          await cancelAlarmNotification(notificationId);
        } catch (e) {
          console.error("Failed to cancel notification:", e);
        }
        notificationId = undefined;
      }
    } else {
      // Nyalakan: schedule notification
      try {
        notificationId = await scheduleAlarmNotification(
          alarm.id,
          alarm.time,
          alarm.label,
          alarm.sound,
        );
      } catch (e) {
        console.error("Failed to schedule notification:", e);
      }
    }

    await updateAlarm(id, {
      enabled: !alarm.enabled,
      notificationId,
    });
  };

  return {
    alarms,
    loading,
    addAlarm,
    updateAlarm,
    deleteAlarm,
    toggleAlarm,
    loadAlarms,
  };
};
