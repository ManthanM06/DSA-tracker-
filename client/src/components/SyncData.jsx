import React, { useState } from "react";
import { fetchStats } from "../services/api";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";

const SyncData = () => {
  const [leetcode, setLeetcode] = useState("");
  const [codeforces, setCodeforces] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSync = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setData(null);

    try {
      const result = await fetchStats(leetcode, codeforces);
      setData(result.data);
    } catch (err) {
      setError(err.error || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Sync Your Profiles
      </h2>

      <form onSubmit={handleSync} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              LeetCode Handle
            </label>
            <input
              type="text"
              value={leetcode}
              onChange={(e) => setLeetcode(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-blue-500 outline-none bg-gray-50"
              placeholder="e.g. neal_wu"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Codeforces Handle
            </label>
            <input
              type="text"
              value={codeforces}
              onChange={(e) => setCodeforces(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-blue-500 outline-none bg-gray-50"
              placeholder="e.g. tourist"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:bg-blue-300"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin mr-2 h-4 w-4" /> Syncing...
            </>
          ) : (
            "Fetch Analytics"
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-md flex items-center">
          <AlertCircle className="h-5 w-5 mr-2" />
          {error}
        </div>
      )}

      {/* Success Data Display */}
      {data && (
        <div className="mt-6 p-4 bg-green-50 rounded-md border border-green-100">
          <div className="flex items-center mb-2 text-green-800 font-semibold">
            <CheckCircle className="h-5 w-5 mr-2" />
            Data Fetched Successfully!
          </div>
          <div className="bg-gray-900 text-green-400 p-4 rounded-md overflow-auto max-h-64 text-xs font-mono">
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default SyncData;
