import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export interface Alarm {
  id: string;
  time: string; // Format: "HH:mm"
  label: string;
  enabled: boolean;
  days: string[]; // Hari: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
}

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

  // Tambah alarm baru
  const addAlarm = async (alarm: Omit<Alarm, "id">) => {
    const newAlarm: Alarm = {
      ...alarm,
      id: Date.now().toString(),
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

  // Hapus alarm
  const deleteAlarm = async (id: string) => {
    const updated = alarms.filter((alarm) => alarm.id !== id);
    await saveAlarms(updated);
  };

  // Toggle alarm enabled/disabled
  const toggleAlarm = async (id: string) => {
    const alarm = alarms.find((a) => a.id === id);
    if (alarm) {
      await updateAlarm(id, { enabled: !alarm.enabled });
    }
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
