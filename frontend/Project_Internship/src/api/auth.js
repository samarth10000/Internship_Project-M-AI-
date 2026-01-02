import axios from "axios";

export const checkAuth = async () => {
  try {
    const response = await axios.get("http://localhost:3000/api/auth/me", {
      withCredentials: true,
    });

    return response.data.user; // logged in
  } catch {
    return null; // not logged in
  }
};
