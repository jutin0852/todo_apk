import { api } from "../convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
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
import { useTheme } from "../context/ThemeContext";
import { FilterType, Task } from "../types/task";
import { Id } from "../convex/_generated/dataModel";
import { useTask } from "../api/task";
import DraggableFlatList, {
  ScaleDecorator,
} from "react-native-draggable-flatlist";

export default function index() {
  const { theme } = useTheme();
  const {
    getFilteredTasks,
    tasks,
    handleDelete,
    handleSubmit,
    handleClear,
    handleToggle,
    filter,
    setFilter,
  } = useTask();

  const filteredTasks = getFilteredTasks();
  const activeCount = tasks?.filter((task) => !task.completed).length || 0;
  const updateOrder = useMutation(api.task.updateOrder);

  if (!tasks) {
    return (
      <ThemedContainer style={styles.container}>
        <ThemedText style={styles.loading}>Loading...</ThemedText>
      </ThemedContainer>
    );
  }

  return (
    <ThemedContainer style={styles.container}>
      <Header handleSubmit={handleSubmit} />
      <View style={[styles.listContainer, { shadowColor: theme.shadow }]}>
        {filteredTasks.length === 0 ? (
          <ThemedView style={styles.emptyState}>
            <ThemedText style={styles.emptyText}>
              {filter === "completed"
                ? "No completed tasks"
                : filter === "active"
                  ? "No active tasks"
                  : "No tasks yet"}
            </ThemedText>
          </ThemedView>
        ) : (
          <>
            <ThemedView style={{ borderRadius: 5 }}>
              <DraggableFlatList
                style={{ borderRadius: 5 }}
                showsVerticalScrollIndicator={false} 
                data={tasks}
                keyExtractor={(tasks) => tasks._id}
                onDragEnd={({ data }) => {
                  updateOrder({
                    tasks: data.map((task, index) => ({
                      id: task._id,
                      order: index,
                    })),
                  });
                }}
                renderItem={({ item, drag, isActive }) => (
                  <TouchableOpacity onLongPress={drag}>
                    <List
                      key={item._id}
                      onDelete={() => handleDelete(item._id)}
                      handleChange={() => handleToggle(item._id)}
                      completed={item.completed}
                    >
                      {item.text}
                    </List>
                  </TouchableOpacity>
                )}
              />
            </ThemedView>
          </>
        )}
        <ThemedView style={styles.listFooter}>
          <ThemedText>
            {activeCount} {activeCount === 1 ? "item" : "items"} left
          </ThemedText>
          <TouchableOpacity onPress={handleClear}>
            <ThemedText>Clear Completed</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={styles.tab}>
          <TouchableOpacity onPress={() => setFilter("all")}>
            <ThemedText style={filter === "all" && styles.activeTab}>
              All
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setFilter("active")}>
            <ThemedText style={filter === "active" && styles.activeTab}>
              Active
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setFilter("completed")}>
            <ThemedText style={filter === "completed" && styles.activeTab}>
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
  loading: {
    flex: 1,
    textAlign: "center",
    marginTop: 100,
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
    maxHeight: "57%",
  },
  scrollView: {
    flexGrow: 0,
  },
  firstItem: {
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  emptyState: {
    padding: 40,
    alignItems: "center",
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  emptyText: {
    opacity: 0.5,
  },
  listFooter: {
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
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
  activeTab: {
    color: "#3A7CFD",
  },
  dragText: {
    marginTop: 20,
    textAlign: "center",
  },
});
