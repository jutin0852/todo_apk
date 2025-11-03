import { api } from "../convex/_generated/api";
import { useQuery } from "convex/react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../components/Header";
import { useState } from "react";
import ThemedContainer from "../components/ThemedContainer";
import List from "../components/List";
import ThemedText from "../components/ThemedText";
import ThemedView from "../components/ThemedView";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "../context/ThemeContext";

export default function index() {
  const tasks = useQuery(api.task.get);
  console.log(tasks)

  const { theme } = useTheme();
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build a todo app", completed: true },
    { id: 3, text: "Master React Native", completed: false },
    { id: 4, text: "Master React Native", completed: false },
    { id: 5, text: "Learn React", completed: false },
    { id: 6, text: "Build a todo app", completed: true },
    { id: 7, text: "Master React Native", completed: false },
    { id: 8, text: "Master React Native", completed: false },
  ]);

  const [filter, setFilter] = useState("all");
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleChange = (id) => {
    const newTodo = todos.map((todo) => {
      if (todo.id == id) return { ...todo, completed: !todo.completed };
      return todo;
    });
    setTodos(newTodo);
  };

  const handleSubmit = (text, checked) => {
    if (text.trim() == "") return;
    const id = Date.now();
    console.log(checked);
    const newTodo = { id: id, text: text, completed: checked };
    setTodos([...todos, newTodo]);
  };

  const handleClear = () => {
    setTodos(todos.filter((todo) => todo.completed !== true));
  };

  const filteredTodo = () => {
    switch (filter) {
      case "active":
        return tasks.filter((todo) => !todo.completed);
      case "completed":
        return tasks.filter((todo) => todo.completed);
      default:
        return tasks;
    }
  };

  const getFilteredTodo = filteredTodo();

  return (
    <ThemedContainer style={styles.container}>
      <Header handleSubmit={handleSubmit} />
      <View style={[styles.listContainer, { shadowColor: theme.shadow }]}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {getFilteredTodo.map((todo, i) => (
            <List
              key={todo._id}
              style={i == 0 && styles.firstItem}
              onDelete={() => deleteTodo(todo.id)}
              handleChange={() => handleChange(todo.id)}
              completed={todo.completed}
            >
              {todo.text}
            </List>
          ))}
          <ThemedView style={styles.listFooter}>
            <ThemedText>{todos.length} Items left</ThemedText>
            <TouchableOpacity onPress={handleClear}>
              <ThemedText>Clear Completed</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ScrollView>
        <ThemedView style={styles.tab}>
          <TouchableOpacity onPress={() => setFilter("all")}>
            <ThemedText style={filter === "all" && { color: "#3A7CFD" }}>
              All
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setFilter("active")}>
            <ThemedText style={filter === "active" && { color: "#3A7CFD" }}>
              Active
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setFilter("completed")}>
            <ThemedText style={filter === "completed" && { color: "#3A7CFD" }}>
              Completed
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
        <ThemedText style={styles.dragText}>
          Drag and drop to reorder
        </ThemedText>
      </View>
    </ThemedContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  img: {
    position: "absolute",
  },
  listContainer: {
    marginHorizontal: 24,
    flex: 1,
    elevation: 3,
    position: "relative",
    top: -13,
    shadowOffset: { width: 0, height: 50 },
    shadowOpacity: 0.65,
    shadowRadius: 50,
  },
  firstItem: {
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  listFooter: {
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    fontFamily: "josefin-sans",
  },
  tab: {
    marginTop: 16,
    flexDirection: "row",
    paddingTop: 15,
    paddingBottom: 19,

    paddingHorizontal: 60,
    borderRadius: 5,
    justifyContent: "space-between",
  },
  dragText: {
    margin: "auto",
    marginTop: 20,
  },
  scrollView: {
    flexGrow: 0,
  },
});
