import React, { useMemo } from "react";
import { StyleSheet, Text, ScrollView, View } from "react-native";
import { MotiView } from "moti";
import { displayTime } from "./utils";

function Result({ results }) {
  // Find fastest & slowest laps
  const { fastest, slowest } = useMemo(() => {
    if (results.length === 0) return { fastest: null, slowest: null };
    let fastest = Math.min(...results);
    let slowest = Math.max(...results);
    return { fastest, slowest };
  }, [results]);

  return (
    <ScrollView style={styles.scroll}>
      {results.map((item, index) => {
        const lapNumber = results.length - index;
        let textColor = "#fff";

        if (item === fastest) textColor = "#4caf50"; // green
        if (item === slowest) textColor = "#f44336"; // red

        return (
          <MotiView
            key={index}
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: "timing", duration: 400 }}
            style={[
              styles.resultItem,
              { backgroundColor: index % 2 === 0 ? "#1a1a1a" : "#121212" }, // alternating rows
            ]}
          >
            <Text style={[styles.resultItemText, { color: textColor }]}>
              Lap {lapNumber}
            </Text>
            <Text style={[styles.resultItemText, { color: textColor }]}>
              {displayTime(item)}
            </Text>
          </MotiView>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    marginTop: 10,
  },
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#313131",
    height: 50,
    paddingHorizontal: 20,
  },
  resultItemText: {
    fontSize: 16,
    fontWeight: "500",
  },
});

export default React.memo(Result);
