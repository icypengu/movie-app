import Toast from "react-native-toast-message";

export const showToast = {
  error: (message: string, title?: string) => {
    Toast.show({
      type: "error",
      text1: title || "Error",
      text2: message,
      position: "top",
      visibilityTime: 4000,
      autoHide: true,
      topOffset: 60,
    });
  },

  success: (message: string, title?: string) => {
    Toast.show({
      type: "success",
      text1: title || "Success",
      text2: message,
      position: "top",
      visibilityTime: 3000,
      autoHide: true,
      topOffset: 60,
    });
  },

  info: (message: string, title?: string) => {
    Toast.show({
      type: "info",
      text1: title || "Info",
      text2: message,
      position: "top",
      visibilityTime: 3000,
      autoHide: true,
      topOffset: 60,
    });
  },

  warning: (message: string, title?: string) => {
    Toast.show({
      type: "error", // Using error type for warning since react-native-toast-message doesn't have a warning type
      text1: title || "Warning",
      text2: message,
      position: "top",
      visibilityTime: 4000,
      autoHide: true,
      topOffset: 60,
    });
  },
};

export const toastMessages = {
  networkError: "Please check your internet connection and try again.",
  serverError: "Something went wrong on our end. Please try again later.",
  movieNotFound: "Movie details not found. Please try again.",
  genericError: "An unexpected error occurred. Please try again.",
  loadingError: "Failed to load content. Please refresh and try again.",
};
