/**
 * Simple Movie App
 * Clean and straightforward implementation
 */

import { API_CONFIG } from "@/config/api";
import "@/config/unistyles"; // Import Unistyles configuration
import { MainNavigator } from "@/navigation/AppNavigator";
import { NavigationContainer } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import { StatusBar, useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: API_CONFIG.REQUEST.STALE_TIME,
      retry: API_CONFIG.REQUEST.RETRY_ATTEMPTS,
    },
  },
});

function App() {
  const isDarkMode = useColorScheme() === "dark";

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar
            barStyle={isDarkMode ? "light-content" : "dark-content"}
            backgroundColor={isDarkMode ? "#000" : "#fff"}
          />
          <MainNavigator />
          <Toast />
        </NavigationContainer>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}

export default App;
