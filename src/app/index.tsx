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
  const [time, setTime] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [dateStr, setDateStr] = useState("");
  const [formVisible, setFormVisible] = useState(false);
  const { alarms, addAlarm, deleteAlarm, toggleAlarm } = useAlarms();

  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === "dark" ? "dark" : "light"];

  // Update digital clock setiap detik
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime({
        hours: String(now.getHours()).padStart(2, "0"),
        minutes: String(now.getMinutes()).padStart(2, "0"),
        seconds: String(now.getSeconds()).padStart(2, "0"),
      });
      setDateStr(
        now.toLocaleDateString("id-ID", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      );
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
      paddingVertical: 50,
      paddingHorizontal: 20,
      backgroundColor: colors.card || "#f9f9f9",
      borderBottomLeftRadius: 40,
      borderBottomRightRadius: 40,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 15,
      elevation: 5,
      marginBottom: 20,
    },
    dateText: {
      fontSize: 14,
      color: colors.tabIconDefault || "#888",
      textTransform: "uppercase",
      letterSpacing: 2,
      marginBottom: 12,
      fontWeight: "700",
    },
    timeWrapper: {
      flexDirection: "row",
      alignItems: "baseline",
    },
    clockText: {
      fontSize: 80,
      fontWeight: "bold",
      color: colors.text,
      fontVariant: ["tabular-nums"],
      letterSpacing: -2,
    },
    secondsText: {
      fontSize: 36,
      fontWeight: "700",
      color: colors.tint || "#4caf50",
      fontVariant: ["tabular-nums"],
      marginLeft: 4,
      marginBottom: 8,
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
        <Text style={styles.dateText}>{dateStr}</Text>
        <View style={styles.timeWrapper}>
          <Text style={styles.clockText}>
            {time.hours}:{time.minutes}
          </Text>
          <Text style={styles.secondsText}>{time.seconds}</Text>
        </View>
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
