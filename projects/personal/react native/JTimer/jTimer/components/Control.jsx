import React from "react";
import { StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";
import { MotiView, AnimatePresence } from "moti";

function Controls({ isRunning, onStartStop, onLapReset }) {
  return (
    <View style={styles.controls}>
      {/* Lap / Reset Button */}
      <TouchableWithoutFeedback onPress={onLapReset}>
        <MotiView
          from={{ scale: 0.9, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "timing", duration: 200 }}
          style={[
            styles.button,
            { backgroundColor: isRunning ? "#555" : "#9e9e9e" },
          ]}
        >
          <Text style={styles.buttonText}>{isRunning ? "Lap" : "Reset"}</Text>
        </MotiView>
      </TouchableWithoutFeedback>

      {/* Start / Stop Button */}
      <TouchableWithoutFeedback onPress={onStartStop}>
        <AnimatePresence exitBeforeEnter>
          <MotiView
            key={isRunning ? "stop" : "start"}
            from={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "timing", duration: 300 }}
            style={[
              styles.button,
              { backgroundColor: isRunning ? "#e53935" : "#43a047" },
            ]}
          >
            <Text style={styles.buttonText}>
              {isRunning ? "Stop" : "Start"}
            </Text>
          </MotiView>
        </AnimatePresence>
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 10,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default Controls;
