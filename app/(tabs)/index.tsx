import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/use-theme";
import { useMutation, useQuery } from "convex/react";
import { Alert, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Header from "../components/Header";
import TodoInput from "../components/TodoInput";
import Animated, { LinearTransition } from "react-native-reanimated";
import { Doc, Id } from "@/convex/_generated/dataModel";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import EmptyState from "../components/EmptyState";
import { createHomeStyles } from "@/assets/styles/home.styles";

export default function Index() {
  const [editTodoId, setEditTodoId] = useState<string | null>(null);

  const { toggleDarkMode, colors } = useTheme();

  const todos = useQuery(api.todos.getTodos);

  const styles = createHomeStyles(colors);

  const deleteTodo = useMutation(api.todos.deleteTodo);
  const toggleTodo = useMutation(api.todos.toggleTodo);

  function handleUpdateTodo(id: Id<"todos">) {

    setEditTodoId(null)
  }

  function handleDeleteTodo(id: Id<"todos">) {
    Alert.alert("Delete Todo", "Are you sure you want ot delete this todo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteTodo({ id }),
      },
    ]);
  }

  function renderItem({ item }: { item: Doc<"todos"> }) {
    return (
      <View style={styles.todoItemWrapper}>
        <LinearGradient
          colors={colors.gradients.surface}
          style={styles.todoItem}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableOpacity
            style={styles.checkbox}
            activeOpacity={0.7}
            onPress={() => toggleTodo({ id: item._id })}
          >
            <LinearGradient
              style={[
                styles.checkboxInner,
                {
                  borderColor: item.isCompleted ? "transparent" : colors.border,
                },
              ]}
              colors={
                item.isCompleted
                  ? colors.gradients.success
                  : colors.gradients.muted
              }
            >
              {item.isCompleted && (
                <Ionicons name="checkmark" size={20} color="#fff" />
              )}
            </LinearGradient>
          </TouchableOpacity>
          <View style={styles.todoTextContainer}>
            {editTodoId !== item._id ? (
              <>
                <Text
                  style={[
                    styles.todoText,
                    item.isCompleted && {
                      textDecorationLine: "line-through",
                      color: colors.text,
                      opacity: 0.6,
                    },
                  ]}
                >
                  {item.text}
                </Text>
                <View style={styles.todoActions}>
                  <TouchableOpacity
                    onPress={() => setEditTodoId(item._id)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={colors.gradients.warning}
                      style={styles.actionButton}
                    >
                      <Ionicons name="pencil" size={14} color="#fff" />
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteTodo(item._id)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={colors.gradients.danger}
                      style={styles.actionButton}
                    >
                      <Ionicons name="trash" size={14} color="#fff" />
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                <TodoInput todo={item} addButtonShown={false} />
                <View style={styles.editButtons}>
                  <TouchableOpacity
                    onPress={() => handleUpdateTodo(item._id)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={colors.gradients.success}
                      style={styles.editButton}
                    >
                      <Ionicons name="checkmark" size={16} color="#fff" />
                      <Text style={styles.editButtonText}>Save</Text>
                    </LinearGradient>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setEditTodoId(null)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={colors.gradients.muted}
                      style={styles.editButton}
                    >
                      <Ionicons name="close" size={16} color="#fff" />
                      <Text style={styles.editButtonText}>Cancel</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={styles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={styles.container}>
        <Header />
        <TodoInput />
        <Animated.FlatList
          data={todos}
          keyExtractor={(todo) => todo._id}
          style={styles.todoList}
          contentContainerStyle={styles.todoListContent}
          itemLayoutAnimation={LinearTransition}
          keyboardDismissMode="on-drag"
          renderItem={renderItem}
          ListEmptyComponent={<EmptyState />}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}
