import React, { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Stopwatch from "./components/Stopwatch";
import SplashScreen from "./components/SplashScreen";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <SafeAreaProvider>
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <Stopwatch />
      )}
    </SafeAreaProvider>
  );
}
