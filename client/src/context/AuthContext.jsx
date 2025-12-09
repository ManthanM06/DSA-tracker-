import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { fetchStats } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Helper: Fetch stats and save to LocalStorage
  const syncUserData = async (userData) => {
    // If no handles are present, don't bother syncing
    if (!userData?.leetcode && !userData?.codeforces) return;

    setIsSyncing(true); // Start loading state
    console.log("🔄 Auto-syncing data for:", userData.username);

    try {
      const data = await fetchStats(
        userData.leetcode || "",
        userData.codeforces || ""
      );

      const storagePayload = {
        stats: data,
        handles: {
          leetcode: userData.leetcode || "",
          codeforces: userData.codeforces || "",
        },
        lastUpdated: new Date().toISOString(),
      };

      localStorage.setItem("dsa-user-stats", JSON.stringify(storagePayload));

      window.dispatchEvent(new Event("storage"));
      console.log("Auto-sync complete");
    } catch (error) {
      console.error("Auto-sync failed:", error);
    } finally {
      setIsSyncing(false); // End loading state
    }
  };

  // 1. Check User on App Start
  useEffect(() => {
    const initAuth = async () => {
      const storedUser = localStorage.getItem("dsa-user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        // Optional: Sync on page refresh if stats are missing
        const storedStats = localStorage.getItem("dsa-user-stats");
        if (!storedStats && (parsedUser.leetcode || parsedUser.codeforces)) {
          await syncUserData(parsedUser);
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  // 2. Login Logic
  const login = async (identifier, password) => {
    const res = await axios.post("/api/auth/login", { identifier, password });

    // Save User Session
    localStorage.setItem("dsa-user", JSON.stringify(res.data));
    setUser(res.data);

    // TRIGGER AUTO-FETCH (Background)
    syncUserData(res.data);

    return res.data;
  };

  const register = async (username, email, password) => {
    const res = await axios.post("/api/auth/register", {
      username,
      email,
      password,
    });
    localStorage.setItem("dsa-user", JSON.stringify(res.data));
    setUser(res.data);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem("dsa-user");
    localStorage.removeItem("dsa-user-stats");
    localStorage.removeItem("dsa-roadmap");
    setUser(null);
  };

  const updateUserHandles = async (leetcode, codeforces) => {
    const config = {
      headers: { Authorization: `Bearer ${user.token}` },
    };
    const res = await axios.put(
      "/api/auth/profile",
      { leetcode, codeforces },
      config
    );

    const updatedUser = {
      ...user,
      leetcode: res.data.leetcode,
      codeforces: res.data.codeforces,
    };

    localStorage.setItem("dsa-user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateUserHandles,
        loading,
        syncUserData,
        isSyncing,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
