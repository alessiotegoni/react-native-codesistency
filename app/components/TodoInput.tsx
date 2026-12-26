import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/use-theme";
import { Entypo } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Alert, TextInput, TouchableOpacity, View } from "react-native";

export default function TodoInput({
  todo,
  addButtonShown = true,
}: {
  todo?: Doc<"todos">;
  addButtonShown?: boolean;
}) {
  const [text, setText] = useState(todo?.text ?? "");

  const { colors } = useTheme();
  const styles = createHomeStyles(colors);

  const addTodo = useMutation(api.todos.addTodo);
  const updateTodo = useMutation(api.todos.updateTodo);

  async function handleTodo() {
    if (!text.trim()) return;

    try {
      if (todo) {
        await updateTodo({ id: todo._id, text });
      } else {
        await addTodo({ text });
        setText("");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to add todo");
    }
  }

  return (
    <View style={styles.inputSection}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={!todo ? "What needs to be done?" : "Edit your todo..."}
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleTodo}
          placeholderTextColor={colors.textMuted}
          autoFocus={!!todo}
        />
        {addButtonShown && (
          <LinearGradient
            colors={
              text.trim() ? colors.gradients.primary : colors.gradients.muted
            }
            style={[styles.addButton, !text.trim() && styles.addButtonDisabled]}
          >
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleTodo}
              disabled={!text.trim()}
            >
              <Entypo name="plus" size={25} color="#fff" />
            </TouchableOpacity>
          </LinearGradient>
        )}
      </View>
    </View>
  );
}
