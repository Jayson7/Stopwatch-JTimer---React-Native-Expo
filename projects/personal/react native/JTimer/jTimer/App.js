import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Stopwatch from "./components/Stopwatch";

export default function App() {
  return (
    <SafeAreaProvider>
      <Stopwatch />
    </SafeAreaProvider>
  );
}
