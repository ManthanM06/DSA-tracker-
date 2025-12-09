import axios from "axios";

const PYTHON_API_URL = "http://127.0.0.1:8000";

export const fetchUserStats = async (leetcodeHandle, codeforcesHandle) => {
  try {
    const response = await axios.post(`${PYTHON_API_URL}/fetch-stats`, {
      leetcode_username: leetcodeHandle,
      codeforces_username: codeforcesHandle,
    });
    return response.data;
  } catch (error) {
    console.error("Bridge Error:", error.message);
    throw error;
  }
};

export const generateRoadmap = async (leetcodeHandle, codeforcesHandle) => {
  try {
    console.log(
      `[Bridge] Requesting Roadmap for: ${leetcodeHandle}, ${codeforcesHandle}`
    );
    const response = await axios.post(`${PYTHON_API_URL}/generate-roadmap`, {
      leetcode_username: leetcodeHandle,
      codeforces_username: codeforcesHandle,
    });
    return response.data;
  } catch (error) {
    console.error("[Bridge] Error generating roadmap");
    throw error;
  }
};
