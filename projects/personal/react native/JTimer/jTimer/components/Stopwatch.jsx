// components/Stopwatch.jsx
import React, { useCallback, useState, useRef } from "react";
import { View, StyleSheet, SafeAreaView, Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import Constants from "expo-constants";
import { Card, Text, Divider } from "react-native-paper";

import Result from "./Result";
import Control from "./Control";
import { displayTime } from "./utils";
import MyHeader from "./Header";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setRunning] = useState(false);
  const [results, setResults] = useState([]);
  const timer = useRef(null);

  // Left button → Lap / Reset
  const handleLeftButtonPress = useCallback(() => {
    if (isRunning) {
      setResults((prev) => [time, ...prev]); // add new lap at top
    } else {
      setResults([]); // clear laps
      setTime(0); // reset timer
    }
  }, [isRunning, time]);

  // Right button → Start / Stop
  const handleRightButtonPress = useCallback(() => {
    if (!isRunning) {
      const interval = setInterval(() => {
        setTime((previousTime) => previousTime + 1);
      }, 10); // every 10ms
      timer.current = interval;
    } else {
      clearInterval(timer.current);
    }
    setRunning((previousState) => !previousState);
  }, [isRunning]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <MyHeader />

      {/* Timer display */}
      <Card style={styles.timerCard} mode="elevated">
        <Card.Content>
          <Text variant="headlineLarge" style={styles.timerText}>
            {displayTime(time)}
          </Text>
        </Card.Content>
      </Card>

      <Divider style={{ marginVertical: 10 }} />

      {/* Controls */}
      <View style={styles.controls}>
        <Control
          isRunning={isRunning}
          handleLeftButtonPress={handleLeftButtonPress}
          handleRightButtonPress={handleRightButtonPress}
        />
      </View>

      {/* Results */}
      <Result results={results} />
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
  timerCard: {
    margin: 20,
    alignItems: "center",
    backgroundColor: "#1E1E1E",
    borderRadius: 16,
  },
  timerText: {
    color: "#E94560", // accent color
    fontWeight: "bold",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
});
