// components/Result.jsx
import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { List, Text } from "react-native-paper";
import Animated, { FadeInRight } from "react-native-reanimated";
import { displayTime } from "./utils";

function Result({ results }) {
  if (!results || results.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No laps yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {results.map((item, index) => {
          const id = `${item}-${index}`; // ✅ stable unique key
          return (
            <Animated.View key={id} entering={FadeInRight.delay(50 * index)}>
              <List.Item
                title={`Lap ${results.length - index}`}
                description={displayTime(item)}
                titleStyle={styles.lapTitle}
                descriptionStyle={styles.lapTime}
                style={styles.listItem}
              />
            </Animated.View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 10,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#121212",
    maxHeight: "60%", // ✅ expands but won’t overflow screen
  },
  scrollContent: {
    paddingBottom: 20,
  },
  listItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C2C",
  },
  lapTitle: {
    color: "#E0E0E0",
    fontWeight: "bold",
  },
  lapTime: {
    color: "#E94560",
    fontSize: 16,
  },
  emptyContainer: {
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    color: "#777",
    fontStyle: "italic",
  },
});

export default React.memo(Result);
