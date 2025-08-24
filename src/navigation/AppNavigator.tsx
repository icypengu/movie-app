import { Icon } from "@/components/ui/Icon";
import { HomeScreen, WatchlistScreen, MovieDetailsScreen } from "@/screens";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { useUnistyles } from "react-native-unistyles";
import { useMovieStore } from "@/store";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TabNavigator: React.FC = () => {
  const { theme } = useUnistyles();
  const { watchlist } = useMovieStore();

  // Determine initial route based on watchlist items
  const initialRouteName = watchlist.length >= 3 ? "Watchlist" : "Home";

  return (
    <Tab.Navigator
      initialRouteName={initialRouteName}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: "Home" | "Bookmark";

          if (route.name === "Home") {
            iconName = "Home";
          } else if (route.name === "Watchlist") {
            iconName = "Bookmark";
          } else {
            iconName = "Home";
          }

          return <Icon name={iconName} size="md" color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Watchlist" component={WatchlistScreen} />
    </Tab.Navigator>
  );
};

export const MainNavigator: React.FC = () => {
  const { theme } = useUnistyles();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Tab" component={TabNavigator} />
      <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />
    </Stack.Navigator>
  );
};
