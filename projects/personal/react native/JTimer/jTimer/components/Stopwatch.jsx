/* eslint-disable react/style-prop-object */
// Stopwatch.jsx
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Platform,
  FlatList,
} from "react-native";
import React, { useCallback, useState, useRef, useMemo } from "react";
import { StatusBar } from "expo-status-bar";
import Constants from "expo-constants";
import Control from "./Control";
import { displayTime } from "./utils";
import MyHeader from "./Header";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setRunning] = useState(false);
  const [results, setResults] = useState([]);
  const timer = useRef(null);

  // Compute fastest & slowest laps
  const { fastest, slowest } = useMemo(() => {
    if (results.length < 2) return { fastest: null, slowest: null };
    const min = Math.min(...results);
    const max = Math.max(...results);
    return { fastest: min, slowest: max };
  }, [results]);

  // Left button → Lap / Reset
  const handleLeftButtonPress = useCallback(() => {
    if (isRunning) {
      setResults((prev) => [time, ...prev]);
    } else {
      setResults([]);
      setTime(0);
    }
  }, [isRunning, time]);

  // Right button → Start/Stop
  const handleRightButtonPress = useCallback(() => {
    if (!isRunning) {
      const interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 10);
      timer.current = interval;
    } else {
      clearInterval(timer.current);
    }
    setRunning((prev) => !prev);
  }, [isRunning]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <MyHeader />

      {/* Timer */}
      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{displayTime(time)}</Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <Control
          isRunning={isRunning}
          handleLeftButtonPress={handleLeftButtonPress}
          handleRightButtonPress={handleRightButtonPress}
        />
      </View>

      {/* Laps */}
      <View style={styles.lapsContainer}>
        <FlatList
          data={results}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item, index }) => {
            const lapNumber = results.length - index;
            let color = "#fff";

            if (item === fastest) color = "green";
            if (item === slowest) color = "red";

            return (
              <View style={styles.lapRow}>
                <Text style={[styles.lapText, { color }]}>Lap {lapNumber}</Text>
                <Text style={[styles.lapText, { color }]}>
                  {displayTime(item)}
                </Text>
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Stopwatch;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: Platform.OS === "android" ? Constants.statusBarHeight : 0,
  },
  timerContainer: {
    flex: 0.3,
    justifyContent: "center",
    alignItems: "center",
  },
  timerText: {
    fontSize: 56,
    fontWeight: "bold",
    color: "#fff",
  },
  controls: {
    flex: 0.2,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  lapsContainer: {
    flex: 0.5,
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  lapRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  lapText: {
    color: "#fff",
    fontSize: 16,
  },
});
