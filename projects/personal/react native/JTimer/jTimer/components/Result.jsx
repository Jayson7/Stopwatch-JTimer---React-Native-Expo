import React from "react";
import { StyleSheet, Text, ScrollView, View } from "react-native";
import { displayTime } from "./utils";

// Display lap times
function Result({ results }) {
  return (
    <ScrollView>
      {results.map((item, index) => (
        <View key={index} style={styles.resultItem}>
          <Text style={styles.resultItemText}>
            Lap {results.length - index}
          </Text>
          <Text style={styles.resultItemText}>{displayTime(item)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#313131", // fixed invalid key borderBlockColor → borderBottomColor
    height: 50,
    paddingHorizontal: 15,
  },
  resultItemText: {
    color: "#fff",
  },
});

export default React.memo(Result);
