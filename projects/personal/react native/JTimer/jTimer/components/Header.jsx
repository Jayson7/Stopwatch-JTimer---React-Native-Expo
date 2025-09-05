import * as React from "react";
import { Appbar } from "react-native-paper";
import { Text, StyleSheet } from "react-native";

const MyHeader = () => (
  <Appbar.Header style={{ backgroundColor: "black", justifyContent: "center" }}>
    <Text style={styles.logo}>JTimer</Text>
  </Appbar.Header>
);

const styles = StyleSheet.create({
  logo: {
    fontFamily: "Orbitron_700Bold", // custom font
    fontSize: 28,
    letterSpacing: 2,
    color: "#00FF9C", // neon green
    textShadowColor: "rgba(0, 255, 156, 0.75)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10, // glowing effect
  },
});

export default MyHeader;
