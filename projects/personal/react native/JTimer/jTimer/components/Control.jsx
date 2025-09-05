import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";

// Control component receives three props:
// - isRunning: boolean to know if timer is running
// - handleLeftButtonPress: function to handle left button press
// - handleRightButtonPress: function to handle right button press
function Control({ isRunning, handleLeftButtonPress, handleRightButtonPress }) {
  return (
    <>
      {/* Left Button (Lap / Reset) */}
      <TouchableOpacity
        style={[
          styles.controlButtonBorder,
          { backgroundColor: isRunning ? "#333" : "#1c1c1e" }, // fixed invalid color
        ]}
        onPress={handleLeftButtonPress}
      >
        <View style={styles.controlButton}>
          <Text style={{ color: isRunning ? "#fff" : "#9d9ca2" }}>
            {isRunning ? "Lap" : "Reset"}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Right Button (Stop / Start) */}
      <TouchableOpacity
        style={[
          styles.controlButtonBorder,
          { backgroundColor: isRunning ? "#340e0d" : "#0a2a12" }, // fixed missing #
        ]}
        onPress={handleRightButtonPress}
      >
        <View style={styles.controlButton}>
          <Text style={{ color: isRunning ? "red" : "white" }}>
            {isRunning ? "Pause" : "Start"}
          </Text>
        </View>
      </TouchableOpacity>
    </>
  );
}

// Center alignment style reused across components
const CENTER = {
  justifyContent: "center", // fixed typo
  alignItems: "center", // fixed assignment to colon
};

const styles = StyleSheet.create({
  controlButtonBorder: {
    ...CENTER,
    width: 70,
    height: 70,
    borderRadius: 70,
  },
  controlButton: {
    ...CENTER,
    width: 65,
    height: 65,
    borderRadius: 65,
    borderColor: "#000",
    borderWidth: 1,
  },
});

export default React.memo(Control);
