import React, { useState, useEffect, useRef } from "react";
import Layout from "../components/Layout";
import { fetchStats } from "../services/api";
import { changeUsername, changePassword, changeAvatar } from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  Loader2,
  Save,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Camera,
  Lock,
  User,
  Edit3,
} from "lucide-react";

const Profile = () => {
  const { user, updateUserHandles } = useAuth(); // We need to update context when username changes

  // -- States --
  const [activeTab, setActiveTab] = useState("connections");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // Connection States
  const [leetcode, setLeetcode] = useState("");
  const [codeforces, setCodeforces] = useState("");

  // Settings States
  const [newUsername, setNewUsername] = useState("");
  const [passwords, setPasswords] = useState({ current: "", new: "" });
  const fileInputRef = useRef(null);

  // Load initial data
  useEffect(() => {
    if (user) {
      setLeetcode(user.leetcode || "");
      setCodeforces(user.codeforces || "");
      setNewUsername(user.username || "");
    }
  }, [user]);

  // --- HANDLERS ---

  // 1. Sync Handles
  const handleSyncSave = async () => {
    if (!leetcode.trim() && !codeforces.trim()) {
      setMessage({
        type: "error",
        text: "Please connect at least one profile.",
      });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const data = await fetchStats(leetcode, codeforces);
      await updateUserHandles(leetcode, codeforces);

      const storagePayload = {
        stats: data,
        handles: { leetcode, codeforces },
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem("dsa-user-stats", JSON.stringify(storagePayload));
      window.dispatchEvent(new Event("storage"));

      setMessage({ type: "success", text: "Profiles synced successfully!" });
    } catch (error) {
      setMessage({ type: "error", text: "Sync failed. Check handles." });
    } finally {
      setLoading(false);
    }
  };

  // 2. Change Username
  const handleUsernameChange = async () => {
    setLoading(true);
    try {
      const res = await changeUsername(newUsername);

      const updatedUser = { ...user, username: res.username };
      localStorage.setItem("dsa-user", JSON.stringify(updatedUser));
      window.location.reload(); // Force refresh to show new name everywhere
    } catch (err) {
      setMessage({ type: "error", text: err });
    } finally {
      setLoading(false);
    }
  };

  // 3. Change Password
  const handlePasswordChange = async () => {
    setLoading(true);
    try {
      await changePassword(passwords.current, passwords.new);
      setMessage({ type: "success", text: "Password changed successfully." });
      setPasswords({ current: "", new: "" });
    } catch (err) {
      setMessage({ type: "error", text: err });
    } finally {
      setLoading(false);
    }
  };

  // 4. Change Avatar (Base64)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50000) {
        // 50KB limit for simple DB storage
        setMessage({ type: "error", text: "Image too large. Max 50KB." });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64 = reader.result;
          await changeAvatar(base64);
          // Update Local User
          const updatedUser = { ...user, profile_picture: base64 };
          localStorage.setItem("dsa-user", JSON.stringify(updatedUser));
          window.location.reload();
        } catch (err) {
          setMessage({ type: "error", text: "Failed to upload image." });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAvatar = async () => {
    try {
      await changeAvatar(null);
      const updatedUser = { ...user, profile_picture: null };
      localStorage.setItem("dsa-user", JSON.stringify(updatedUser));
      window.location.reload();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to remove image." });
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Header Card */}
        <div className="bg-dark-card rounded-2xl p-8 border border-dark-border flex flex-col md:flex-row items-center gap-8">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-3xl overflow-hidden border-2 border-dark-border group-hover:border-primary transition-colors">
              {user?.profile_picture ? (
                <img
                  src={user.profile_picture}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-primary font-bold text-3xl">
                  {user?.username?.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            {/* Camera Icon Overlay */}
            <button
              onClick={() => fileInputRef.current.click()}
              className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-lg hover:bg-primaryHover transition-transform hover:scale-110"
            >
              <Camera className="w-4 h-4" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-1">
              {user?.username}
            </h2>
            <p className="text-dark-text mb-4">{user?.email}</p>

            <div className="flex gap-3 justify-center md:justify-start">
              <button
                onClick={() => setActiveTab("connections")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "connections"
                    ? "bg-primary text-white"
                    : "bg-dark-bg text-dark-text hover:bg-dark-border"
                }`}
              >
                Connections
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "settings"
                    ? "bg-primary text-white"
                    : "bg-dark-bg text-dark-text hover:bg-dark-border"
                }`}
              >
                Settings
              </button>
              {user?.profile_picture && (
                <button
                  onClick={removeAvatar}
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20"
                >
                  Remove Pic
                </button>
              )}
            </div>
          </div>
        </div>

        {/* --- TAB CONTENT --- */}

        {/* 1. CONNECTIONS TAB */}
        {activeTab === "connections" && (
          <div className="bg-dark-card rounded-2xl p-8 border border-dark-border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Platform Handles</h3>
              <span className="text-xs text-dark-text bg-dark-bg px-3 py-1 rounded-full border border-dark-border">
                Auto-sync active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-dark-text">
                  LeetCode
                </label>
                <input
                  type="text"
                  value={leetcode}
                  onChange={(e) => setLeetcode(e.target.value)}
                  className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:border-primary outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-dark-text">
                  Codeforces
                </label>
                <input
                  type="text"
                  value={codeforces}
                  onChange={(e) => setCodeforces(e.target.value)}
                  className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:border-primary outline-none transition-colors"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={handleSyncSave}
                disabled={loading}
                className="flex items-center px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primaryHover transition-all disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="animate-spin mr-2" />
                ) : (
                  <Save className="w-5 h-5 mr-2" />
                )}
                Save & Sync
              </button>
            </div>
          </div>
        )}

        {/* 2. SETTINGS TAB */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Username Change */}
            <div className="bg-dark-card rounded-2xl p-8 border border-dark-border">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Change Username
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-dark-text block mb-2">
                    New Username
                  </label>
                  <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:border-primary outline-none"
                  />
                  <p className="text-xs text-slate-500 mt-2">
                    Can only be changed once every 30 days.
                  </p>
                </div>
                <button
                  onClick={handleUsernameChange}
                  disabled={loading}
                  className="w-full py-3 bg-dark-bg border border-dark-border text-white rounded-xl hover:bg-dark-border transition-colors font-medium"
                >
                  Update Username
                </button>
              </div>
            </div>

            {/* Password Change */}
            <div className="bg-dark-card rounded-2xl p-8 border border-dark-border">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                Change Password
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-dark-text block mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({ ...passwords, current: e.target.value })
                    }
                    className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-dark-text block mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passwords.new}
                    onChange={(e) =>
                      setPasswords({ ...passwords, new: e.target.value })
                    }
                    className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:border-primary outline-none"
                  />
                </div>
                <button
                  onClick={handlePasswordChange}
                  disabled={loading || !passwords.current || !passwords.new}
                  className="w-full py-3 bg-dark-bg border border-dark-border text-white rounded-xl hover:bg-dark-border transition-colors font-medium disabled:opacity-50"
                >
                  Update Password
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Global Message Toast */}
        {message && (
          <div
            className={`fixed bottom-8 right-8 p-4 rounded-xl shadow-2xl flex items-center animate-in slide-in-from-bottom-5 ${
              message.type === "success"
                ? "bg-green-600 text-white"
                : "bg-red-600 text-white"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle className="w-5 h-5 mr-3" />
            ) : (
              <AlertCircle className="w-5 h-5 mr-3" />
            )}
            {message.text}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Profile;
