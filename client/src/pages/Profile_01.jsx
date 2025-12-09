import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { fetchStats } from "../services/api";
import { Loader2, Save, CheckCircle, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const [leetcode, setLeetcode] = useState("");
  const [codeforces, setCodeforces] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // 1. Load saved handles
  useEffect(() => {
    const storedData = localStorage.getItem("dsa-user-stats");
    if (storedData) {
      const parsed = JSON.parse(storedData);
      setLeetcode(parsed.handles?.leetcode || "");
      setCodeforces(parsed.handles?.codeforces || "");
    }
  }, []);

  const handleSave = async () => {
    // FIX 1: Allow saving if AT LEAST ONE handle is present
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
      // FIX 2: Send empty string if handle is missing so backend knows to ignore it
      const lcHandle = leetcode.trim();
      const cfHandle = codeforces.trim();

      const data = await fetchStats(lcHandle, cfHandle);

      // 3. Save clean data structure
      const storagePayload = {
        stats: data,
        handles: {
          leetcode: lcHandle,
          codeforces: cfHandle,
        },
        lastUpdated: new Date().toISOString(),
      };

      // Force update local storage
      localStorage.setItem("dsa-user-stats", JSON.stringify(storagePayload));

      // Dispatch a custom event so Dashboard knows data changed immediately
      window.dispatchEvent(new Event("storage"));

      setMessage({
        type: "success",
        text: "Profiles synced! Check your Dashboard.",
      });
    } catch (error) {
      console.error(error);
      setMessage({
        type: "error",
        text: "Sync failed. Please check your handles.",
      });
    } finally {
      setLoading(false);
    }

    const { updateUserHandles, user } = useAuth(); // Get user from context

    // Load initial handles from User Context, not just local storage
    useEffect(() => {
      if (user) {
        setLeetcode(user.leetcode || "");
        setCodeforces(user.codeforces || "");
      }
    }, [user]);

    const handleSave = async () => {
      // ... validations ...
      setLoading(true);
      try {
        // 1. Fetch Stats (Phase 2 API)
        const data = await fetchStats(leetcode, codeforces);

        // 2. Update Database (New Phase 5 API)
        await updateUserHandles(leetcode, codeforces);

        // 3. Update Local Storage for Dashboard stats display
        // We keep stats in localStorage for caching, but handles are now in DB
        const storagePayload = {
          stats: data,
          handles: { leetcode, codeforces },
          lastUpdated: new Date().toISOString(),
        };
        localStorage.setItem("dsa-user-stats", JSON.stringify(storagePayload));
        window.dispatchEvent(new Event("storage"));

        setMessage({ type: "success", text: "Profiles saved to database!" });
      } catch (error) {
        // ... error handling
      }
    };
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        <div className="bg-dark-card rounded-2xl p-8 border border-dark-border flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-3xl">
            👨‍💻
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Profile Settings</h2>
            <p className="text-dark-text">Manage your connected accounts.</p>
          </div>
        </div>

        <div className="bg-dark-card rounded-2xl p-8 border border-dark-border">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Connected Accounts</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* LeetCode Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-text">
                LeetCode Handle
              </label>
              <input
                type="text"
                value={leetcode}
                onChange={(e) => setLeetcode(e.target.value)}
                className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-700"
                placeholder="e.g. neal_wu"
              />
            </div>

            {/* Codeforces Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-text">
                Codeforces Handle
              </label>
              <input
                type="text"
                value={codeforces}
                onChange={(e) => setCodeforces(e.target.value)}
                className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-700"
                placeholder="e.g. tourist"
              />
            </div>
          </div>

          {message && (
            <div
              className={`mt-6 p-4 rounded-xl text-sm font-medium flex items-center ${
                message.type === "success"
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "bg-red-500/10 text-red-400 border border-red-500/20"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle className="w-4 h-4 mr-2" />
              ) : (
                <AlertCircle className="w-4 h-4 mr-2" />
              )}
              {message.text}
            </div>
          )}
        </div>

        <div className="flex justify-end pt-4">
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center px-8 py-3 bg-primary hover:bg-primaryHover text-white rounded-xl font-bold transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            {loading ? (
              <Loader2 className="animate-spin mr-2" />
            ) : (
              <Save className="w-5 h-5 mr-2" />
            )}
            {loading ? "Syncing..." : "Save & Sync"}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
