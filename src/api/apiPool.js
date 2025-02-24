import AppInstance from "./BaseUrl";
import axios from "axios";


// For User 
export const User = {
  User: async (data) => {
    try {
      const url = `"https://flyzone.ai/`;
      const response = await AppInstance.get(url);
      return response;
    } catch (error) {
      return handleError(error);
    }
  },
};

// For Error handling
const handleError = (error) => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      console.error("Axios error response:", error.response.data);
    } else if (error.request) {
      console.error("No response received:", error.request);
    } else {
      console.error("Error setting up request:", error.message);
    }
  } else {
    console.error("An unexpected error occurred:", error.message);
  }
  throw error;
};
