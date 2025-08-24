import { NavigatorScreenParams } from "@react-navigation/native";

// Tab Navigator Types
export type RootTabParamList = {
  Home: undefined;
  Watchlist: undefined;
};

// Main Root Stack Types
export type RootStackParamList = {
  Tab: NavigatorScreenParams<RootTabParamList>;
  MovieDetails: { movieId: string };
};
