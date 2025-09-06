import React, { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Stopwatch from "./components/Stopwatch";
import SplashScreen from "./components/SplashScreen";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <SafeAreaProvider>
      {loading ? (
        <SplashScreen onFinish={() => setLoading(false)} />
      ) : (
        <Stopwatch />
      )}
    </SafeAreaProvider>
  );
}
