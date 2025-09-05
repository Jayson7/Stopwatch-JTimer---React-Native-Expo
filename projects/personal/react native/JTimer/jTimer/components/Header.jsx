// components/Header.jsx
import * as React from "react";
import { Appbar, Text } from "react-native-paper";
import { StyleSheet } from "react-native";

const MyHeader = () => {
  return (
    <Appbar.Header style={styles.header}>
      {/* Custom logo-like title */}
      <Appbar.Content
        title={
          <Text variant="headlineMedium" style={styles.logoText}>
            JTimer
          </Text>
        }
      />
    </Appbar.Header>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#121212", // dark theme
    elevation: 4,
  },
  logoText: {
    textAlign: "center",
    color: "#E94560", // accent color
    fontWeight: "bold",
    letterSpacing: 2, // makes it look logo-like
    fontSize: 22,
  },
});

export default MyHeader;
