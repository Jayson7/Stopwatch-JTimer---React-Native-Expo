// components/Control.jsx
import React from "react";
import { StyleSheet, View } from "react-native";
import { Button } from "react-native-paper";

function Control({ isRunning, handleLeftButtonPress, handleRightButtonPress }) {
  return (
    <View style={styles.container}>
      {/* Left Button (Lap / Reset) */}
      <Button
        mode="outlined"
        onPress={handleLeftButtonPress}
        style={styles.button}
        labelStyle={styles.label}
        buttonColor={isRunning ? "#1E1E1E" : "#2C2C2C"}
        textColor={isRunning ? "#E0E0E0" : "#9D9CA2"}
      >
        {isRunning ? "Lap" : "Reset"}
      </Button>

      {/* Right Button (Start / Stop) */}
      <Button
        mode="contained"
        onPress={handleRightButtonPress}
        style={[
          styles.button,
          { backgroundColor: isRunning ? "#E94560" : "#21BF73" },
        ]}
        labelStyle={[styles.label, { color: "#FFF" }]}
      >
        {isRunning ? "Stop" : "Start"}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  button: {
    flex: 1,
    marginHorizontal: 10,
    borderRadius: 50, // pill-shaped
    paddingVertical: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});

export default React.memo(Control);
