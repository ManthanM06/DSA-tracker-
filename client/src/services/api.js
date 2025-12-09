import axios from "axios";

// Proxy handles base URL
export const fetchStats = async (leetcode, codeforces) => {
  try {
    const response = await axios.post("/api/test-pipeline", {
      leetcode,
      codeforces,
    });
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error.response ? error.response.data : new Error("Network Error");
  }
};

export const fetchRoadmap = async (leetcode, codeforces) => {
  try {
    const response = await axios.post("/api/roadmap", { leetcode, codeforces });
    return response.data;
  } catch (error) {
    console.error("Roadmap API Error:", error);
    throw error.response ? error.response.data : new Error("Network Error");
  }
};

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("dsa-user"));
  return user?.token
    ? { headers: { Authorization: `Bearer ${user.token}` } }
    : {};
};

export const changeUsername = async (newUsername) => {
  try {
    const res = await axios.put(
      "/api/auth/username",
      { newUsername },
      getAuthHeader()
    );
    return res.data;
  } catch (error) {
    throw error.response?.data?.error || "Failed to update username";
  }
};

export const changePassword = async (currentPassword, newPassword) => {
  try {
    const res = await axios.put(
      "/api/auth/password",
      { currentPassword, newPassword },
      getAuthHeader()
    );
    return res.data;
  } catch (error) {
    throw error.response?.data?.error || "Failed to update password";
  }
};

export const changeAvatar = async (base64Image) => {
  try {
    const res = await axios.put(
      "/api/auth/avatar",
      { avatar: base64Image },
      getAuthHeader()
    );
    return res.data;
  } catch (error) {
    throw error.response?.data?.error || "Failed to update avatar";
  }
};
