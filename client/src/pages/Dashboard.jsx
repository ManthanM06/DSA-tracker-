import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  CheckCircle,
  Clock,
  Zap,
  TrendingUp,
  Activity,
  User,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const { isSyncing } = useAuth();

  // Load data function
  const loadData = () => {
    const storedData = localStorage.getItem("dsa-user-stats");
    if (storedData) {
      setUserData(JSON.parse(storedData));
    }
  };

  useEffect(() => {
    loadData();
    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  // 1. LOADING STATE (Syncing)
  if (isSyncing) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-pulse">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">
            Syncing your history...
          </h2>
          <p className="text-dark-text">
            Fetching latest submissions from LeetCode & Codeforces.
          </p>
        </div>
      </Layout>
    );
  }

  // 2. EMPTY STATE (No Data)
  if (!userData) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <div className="w-20 h-20 bg-dark-card rounded-3xl flex items-center justify-center mb-6 border border-dark-border">
            <User className="text-primary w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">
            Welcome to DevTrack
          </h2>
          <Link
            to="/profile"
            className="px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primaryHover transition-all shadow-lg shadow-primary/25"
          >
            Connect Profiles
          </Link>
        </div>
      </Layout>
    );
  }

  // --- DATA PARSING LOGIC ---
  const { handles } = userData;
  const rawStats = userData.stats || {};
  const stats = rawStats.data || rawStats;

  // 1. LEETCODE
  const lcObj = stats.leetcode || {};
  const lcSolved = lcObj.stats?.total_solved || lcObj.total_solved || 0;

  // 2. CODEFORCES
  const cfObj = stats.codeforces || {};
  const cfAnalytics = cfObj.analytics || {};
  const cfSolved = cfAnalytics.verdict_stats?.OK || 0;

  const totalSolved = lcSolved + cfSolved;

  // 3. TOPICS
  const cfTopics = cfAnalytics.topics || {};
  const lcTopics = lcObj.topics || {};

  const mergedTopics = {};
  const addTopics = (sourceTopics) => {
    Object.entries(sourceTopics).forEach(([topic, count]) => {
      const key = topic.toLowerCase();
      mergedTopics[key] = (mergedTopics[key] || 0) + count;
    });
  };
  addTopics(lcTopics);
  addTopics(cfTopics);

  const sortedTopics = Object.entries(mergedTopics)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => a.count - b.count);

  let strongestTopic = "None";
  let strongestCount = 0;
  let weakestTopic = "None";
  let weakestCount = 0;

  if (sortedTopics.length > 0) {
    const strong = sortedTopics[sortedTopics.length - 1];
    strongestTopic = strong.topic;
    strongestCount = strong.count;

    const weak = sortedTopics[0];
    weakestTopic = weak.topic;
    weakestCount = weak.count;
  }

  return (
    <Layout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Dashboard Overview
          </h1>
          <div className="flex items-center gap-3 text-dark-text">
            {handles?.leetcode && (
              <span className="flex items-center gap-2 bg-dark-card px-3 py-1 rounded-lg border border-dark-border text-sm">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                LC:{" "}
                <span className="text-white font-mono">{handles.leetcode}</span>
              </span>
            )}
            {handles?.codeforces && (
              <span className="flex items-center gap-2 bg-dark-card px-3 py-1 rounded-lg border border-dark-border text-sm">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                CF:{" "}
                <span className="text-white font-mono">
                  {handles.codeforces}
                </span>
              </span>
            )}
          </div>
        </div>
        <div className="text-right hidden sm:block">
          <span className="text-xs text-dark-text bg-dark-card px-3 py-1 rounded-full border border-dark-border">
            Last synced:{" "}
            {userData.lastUpdated
              ? new Date(userData.lastUpdated).toLocaleTimeString()
              : ""}
          </span>
        </div>
      </div>

      {/* --- Stat Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Total Solved */}
        <div className="bg-dark-card p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group relative overflow-hidden">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-green-500/10 rounded-xl text-green-500">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-4xl font-bold text-white mb-1">{totalSolved}</h3>
          <p className="text-dark-text text-sm">Total Problems Solved</p>
          <div className="mt-3 flex gap-2 text-xs font-mono">
            <span className="px-2 py-1 bg-dark-bg rounded text-slate-400 border border-dark-border">
              LC: {lcSolved}
            </span>
            <span className="px-2 py-1 bg-dark-bg rounded text-slate-400 border border-dark-border">
              CF: {cfSolved}
            </span>
          </div>
        </div>

        {/* Accuracy */}
        <div className="bg-dark-card p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
              <Zap className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-4xl font-bold text-white mb-1">50%</h3>
          <p className="text-dark-text text-sm">Estimated Accuracy</p>
          <p className="text-xs text-slate-500 mt-1">
            Based on recent submissions
          </p>
        </div>

        {/* Strongest Topic */}
        <div className="bg-dark-card p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-4xl font-bold text-white mb-1 capitalize truncate">
            {strongestTopic}
          </h3>
          <p className="text-dark-text text-sm">Strongest Topic</p>
          <p className="text-xs text-slate-500 mt-1">
            {strongestCount > 0
              ? `${strongestCount} problems solved`
              : "No data available"}
          </p>
        </div>

        {/* Weakest Topic */}
        <div className="bg-dark-card p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-red-500/10 rounded-xl text-red-500">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-4xl font-bold text-white mb-1 capitalize truncate">
            {weakestTopic !== "None" ? weakestTopic : "--"}
          </h3>
          <p className="text-dark-text text-sm">Weakest Topic</p>
          <p className="text-xs text-slate-500 mt-1">
            {weakestCount > 0
              ? `${weakestCount} problems solved`
              : "Needs attention"}
          </p>
        </div>

        {/* Time Spent */}
        <div className="bg-dark-card p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-500">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-4xl font-bold text-white mb-1">--</h3>
          <p className="text-dark-text text-sm">Time Spent on DSA</p>
        </div>

        {/* Consistency */}
        <div className="bg-dark-card p-6 rounded-2xl border border-dark-border hover:border-primary/50 transition-colors group">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-500">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-4xl font-bold text-white mb-1">--</h3>
          <p className="text-dark-text text-sm">Consistency Score</p>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
