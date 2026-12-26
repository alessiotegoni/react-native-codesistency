import { createSettingsStyles } from "@/assets/styles/settings.styles";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function DangerZone() {
  const { colors } = useTheme();
  const settingsStyles = createSettingsStyles(colors);

  const deleteTodos = useMutation(api.todos.clearAllTodos);

  function handleDeleteTodos() {
    Alert.prompt(
      "Reset App",
      "⚠️ This will delete ALL yout todos permanently. Type 'todos' to confirm.",
      async (text) => {
        try {
          if (text !== "todos") throw new Error("Type correctly 'todos'");
          const result = await deleteTodos();
          Alert.alert(
            "App Reset",
            `Sucesfully deleted ${result.deletedCount} todos`
          );
        } catch (err) {
          Alert.alert(
            "Error",
            err instanceof Error ? err.message : `Failed to reset app`
          );
        }
      },
      "plain-text"
    );
    // Alert.alert(
    //   "Reset App",
    //   "⚠️ This will delete ALL yout todos permanently. Type 'todos' to confirm.",
    //   [
    //     { style: "cancel", text: "Cancel" },
    //     {
    //       style: "destructive",
    //       text: "Delete All",
    //       onPress: () => deleteTodos(),
    //     },
    //   ]
    // );
  }

  return (
    <LinearGradient
      colors={colors.gradients.surface}
      style={settingsStyles.section}
    >
      <Text style={settingsStyles.sectionTitleDanger}>Danger Zone</Text>
      <TouchableOpacity
        style={[settingsStyles.actionButton, { borderBottomWidth: 0 }]}
        onPress={handleDeleteTodos}
        activeOpacity={0.7}
      >
        <View style={settingsStyles.settingLeft}>
          <LinearGradient
            colors={colors.gradients.danger}
            style={settingsStyles.settingIcon}
          >
            <Ionicons name="trash" size={18} color="#fff" />
          </LinearGradient>
          <Text style={settingsStyles.actionTextDanger}>Reset App</Text>
        </View>
        <Ionicons name="link" size={20} color={colors.textMuted} />
      </TouchableOpacity>
    </LinearGradient>
  );
}
