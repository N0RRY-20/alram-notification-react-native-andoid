import { Colors } from "@/constants/theme";
import { Alarm } from "@/hooks/use-alarms";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";

interface AlarmItemProps {
  alarm: Alarm;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (alarm: Alarm) => void;
}

const DAYS_SHORT = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const AlarmItem: React.FC<AlarmItemProps> = ({
  alarm,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === "dark" ? "dark" : "light"];

  const isWeekday = alarm.days.length > 0;
  const daysDisplay = alarm.days.join(", ");

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginVertical: 8,
      marginHorizontal: 16,
      backgroundColor: colors.card || "#f5f5f5",
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border || "#e0e0e0",
    },
    content: {
      flex: 1,
    },
    timeText: {
      fontSize: 24,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 4,
    },
    labelText: {
      fontSize: 14,
      color: colors.text,
      marginBottom: 4,
    },
    daysText: {
      fontSize: 12,
      color: colors.tabIconDefault,
    },
    actions: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    deleteBtn: {
      padding: 8,
      borderRadius: 6,
      backgroundColor: "#ff6b6b",
    },
    deleteBtnText: {
      color: "white",
      fontSize: 12,
      fontWeight: "bold",
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.timeText}>{alarm.time}</Text>
        <Text style={styles.labelText}>{alarm.label || "Alarm"}</Text>
        {isWeekday && <Text style={styles.daysText}>{daysDisplay}</Text>}
      </View>

      <View style={styles.actions}>
        <Switch
          value={alarm.enabled}
          onValueChange={() => onToggle(alarm.id)}
          trackColor={{ false: "#ccc", true: "#81c784" }}
          thumbColor={alarm.enabled ? "#4caf50" : "#f4f3f4"}
        />
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => onDelete(alarm.id)}
        >
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
