import { AlarmForm } from "@/components/alarm-form";
import { AlarmItem } from "@/components/alarm-item";
import { Colors } from "@/constants/theme";
import { useAlarms } from "@/hooks/use-alarms";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [currentTime, setCurrentTime] = useState("00:00");
  const [formVisible, setFormVisible] = useState(false);
  const { alarms, addAlarm, deleteAlarm, toggleAlarm } = useAlarms();

  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === "dark" ? "dark" : "light"];

  // Update digital clock setiap detik
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);
    };

    updateTime(); // Update immediately
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAddAlarm = async (alarm: Omit<any, "id">) => {
    await addAlarm(alarm);
    setFormVisible(false);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    clockContainer: {
      alignItems: "center",
      paddingVertical: 40,
      borderBottomWidth: 1,
      borderBottomColor: colors.border || "#e0e0e0",
    },
    clockText: {
      fontSize: 64,
      fontWeight: "bold",
      color: colors.text,
      fontVariant: ["tabular-nums"],
    },
    content: {
      flex: 1,
      paddingVertical: 12,
    },
    emptyText: {
      textAlign: "center",
      color: colors.tabIconDefault,
      fontSize: 14,
      paddingVertical: 40,
    },
    addButton: {
      position: "absolute",
      bottom: 30,
      right: 30,
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: "#4caf50",
      alignItems: "center",
      justifyContent: "center",
      elevation: 5,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 3,
    },
    addButtonText: {
      fontSize: 28,
      color: "white",
      fontWeight: "bold",
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Digital Clock */}
      <View style={styles.clockContainer}>
        <Text style={styles.clockText}>{currentTime}</Text>
      </View>

      {/* Alarms List */}
      <ScrollView style={styles.content}>
        {alarms.length === 0 ? (
          <Text style={styles.emptyText}>No alarms yet. Tap + to add one.</Text>
        ) : (
          alarms.map((alarm) => (
            <AlarmItem
              key={alarm.id}
              alarm={alarm}
              onToggle={toggleAlarm}
              onDelete={deleteAlarm}
            />
          ))
        )}
      </ScrollView>

      {/* Add Button (FAB) */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setFormVisible(true)}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      {/* Alarm Form Modal */}
      <AlarmForm
        visible={formVisible}
        onClose={() => setFormVisible(false)}
        onSave={handleAddAlarm}
      />
    </SafeAreaView>
  );
}
