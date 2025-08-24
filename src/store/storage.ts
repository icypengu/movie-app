import { createJSONStorage } from "zustand/middleware";
import { MMKV } from "react-native-mmkv";

// Create MMKV storage instance
export const storage = new MMKV({
  id: "movie-app-storage",
});

// Create JSON storage adapter for Zustand
export const mmkvStorage = createJSONStorage(() => ({
  setItem: (name, value) => {
    storage.set(name, JSON.stringify(value));
  },
  getItem: name => {
    const value = storage.getString(name);
    return value ? JSON.parse(value) : null;
  },
  removeItem: name => {
    storage.delete(name);
  },
}));
