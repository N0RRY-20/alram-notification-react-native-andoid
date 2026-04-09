import { Colors } from "@/constants/theme";
import { Alarm, ALARM_SOUNDS } from "@/hooks/use-alarms";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface AlarmFormProps {
  visible: boolean;
  onClose: () => void;
  onSave: (alarm: Omit<Alarm, "id">) => void;
  initialAlarm?: Alarm;
}

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const AlarmForm: React.FC<AlarmFormProps> = ({
  visible,
  onClose,
  onSave,
  initialAlarm,
}) => {
  const [time, setTime] = useState(initialAlarm?.time || "07:00");
  const [label, setLabel] = useState(initialAlarm?.label || "");
  const [selectedDays, setSelectedDays] = useState<string[]>(
    initialAlarm?.days || [],
  );
  const [sound, setSound] = useState(initialAlarm?.sound || "bell.mp3");

  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === "dark" ? "dark" : "light"];

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  const handleSave = () => {
    onSave({
      time,
      label,
      enabled: initialAlarm?.enabled ?? true,
      days: selectedDays,
      sound,
    });
    onClose();
  };

  const handleClose = () => {
    setTime(initialAlarm?.time || "07:00");
    setLabel(initialAlarm?.label || "");
    setSelectedDays(initialAlarm?.days || []);
    setSound(initialAlarm?.sound || "bell.mp3");
    onClose();
  };

  const styles = StyleSheet.create({
    modal: {
      flex: 1,
      justifyContent: "flex-end",
      backgroundColor: "rgba(0,0,0,0.5)",
    },
    container: {
      backgroundColor: colors.background,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: 16,
      paddingVertical: 20,
      maxHeight: "80%",
    },
    title: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.text,
      marginBottom: 8,
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border || "#ddd",
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      marginBottom: 16,
      color: colors.text,
      fontSize: 14,
    },
    daysContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 20,
    },
    dayBtn: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border || "#ddd",
    },
    dayBtnSelected: {
      backgroundColor: "#4caf50",
      borderColor: "#4caf50",
    },
    dayBtnText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: "600",
    },
    dayBtnTextSelected: {
      color: "white",
    },
    buttonContainer: {
      flexDirection: "row",
      gap: 12,
    },
    button: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: "center",
    },
    cancelBtn: {
      backgroundColor: "#ccc",
    },
    saveBtn: {
      backgroundColor: "#4caf50",
    },
    buttonText: {
      fontWeight: "600",
      fontSize: 14,
    },
    cancelBtnText: {
      color: "#333",
    },
    saveBtnText: {
      color: "white",
    },
  });

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.modal}>
        <ScrollView style={styles.container}>
          <Text style={styles.title}>
            {initialAlarm ? "Edit Alarm" : "Add New Alarm"}
          </Text>

          <Text style={styles.label}>Time (HH:mm)</Text>
          <TextInput
            style={styles.input}
            placeholder="07:00"
            value={time}
            onChangeText={setTime}
            placeholderTextColor={colors.tabIconDefault}
          />

          <Text style={styles.label}>Label (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Wake up"
            value={label}
            onChangeText={setLabel}
            placeholderTextColor={colors.tabIconDefault}
          />

          <Text style={styles.label}>Repeat Days</Text>
          <View style={styles.daysContainer}>
            {DAYS.map((day) => (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayBtn,
                  selectedDays.includes(day) && styles.dayBtnSelected,
                ]}
                onPress={() => toggleDay(day)}
              >
                <Text
                  style={[
                    styles.dayBtnText,
                    selectedDays.includes(day) && styles.dayBtnTextSelected,
                  ]}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Alarm Sound</Text>
          <View style={styles.daysContainer}>
            {ALARM_SOUNDS.map((s) => (
              <TouchableOpacity
                key={s.value}
                style={[
                  styles.dayBtn,
                  sound === s.value && styles.dayBtnSelected,
                ]}
                onPress={() => setSound(s.value)}
              >
                <Text
                  style={[
                    styles.dayBtnText,
                    sound === s.value && styles.dayBtnTextSelected,
                  ]}
                >
                  {s.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelBtn]}
              onPress={handleClose}
            >
              <Text style={[styles.buttonText, styles.cancelBtnText]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveBtn]}
              onPress={handleSave}
            >
              <Text style={[styles.buttonText, styles.saveBtnText]}>Save</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};
