import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { fetchRoadmap } from "../services/api";
import {
  Calendar,
  BookOpen,
  Code,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Target,
  Zap,
  Loader2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

const Recommendations = () => {
  const [planData, setPlanData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const generateNewPlan = async () => {
    setLoading(true);
    setError(null);
    try {
      const storedStats = localStorage.getItem("dsa-user-stats");
      if (!storedStats) {
        setError("Please connect your profiles first.");
        setLoading(false);
        return;
      }
      const { handles } = JSON.parse(storedStats);
      const data = await fetchRoadmap(handles.leetcode, handles.codeforces);
      setPlanData(data);
      localStorage.setItem("dsa-roadmap", JSON.stringify(data));
    } catch (err) {
      console.error(err);
      setError("Failed to generate plan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const cachedRoadmap = localStorage.getItem("dsa-roadmap");
    if (cachedRoadmap) {
      setPlanData(JSON.parse(cachedRoadmap));
      setLoading(false);
    } else {
      generateNewPlan();
    }
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="h-[60vh] flex flex-col items-center justify-center text-white">
          <Loader2 className="w-12 h-12 animate-spin mb-4 text-primary" />
          <h2 className="text-xl font-bold">
            Building your personalized plan...
          </h2>
          <p className="text-dark-text">
            Fetching recommended problems for your weak topics.
          </p>
        </div>
      </Layout>
    );
  }

  if (!planData || error) {
    return (
      <Layout>
        <div className="h-[60vh] flex flex-col items-center justify-center text-white text-center">
          <AlertCircle className="w-12 h-12 mb-4 text-red-400" />
          <h2 className="text-xl font-bold">Unable to generate plan</h2>
          <p className="text-dark-text mb-4">
            Ensure your profiles are connected properly.
          </p>
          <button
            onClick={generateNewPlan}
            className="px-6 py-2 bg-primary rounded-lg text-white font-bold hover:bg-primaryHover"
          >
            Retry
          </button>
        </div>
      </Layout>
    );
  }

  const { focus_areas, plan } = planData;

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Personalized Roadmap
            </h1>
            <p className="text-dark-text">
              AI-generated plan based on your recent performance.
            </p>
          </div>

          <button
            onClick={generateNewPlan}
            className="flex items-center gap-2 px-4 py-2 bg-dark-card border border-dark-border text-white rounded-lg hover:border-primary hover:text-primary transition-all active:scale-95"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Regenerate Plan</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* --- LEFT PANEL: FOCUS AREAS --- */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6 h-full">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Top Focus Areas
              </h3>

              <div className="space-y-6">
                {focus_areas.map((area, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-white group-hover:text-primary transition-colors capitalize">
                        {area.topic}
                      </h4>
                      {area.trend === "down" && (
                        <ArrowDownRight className="w-4 h-4 text-red-400" />
                      )}
                      {area.trend === "stable" && (
                        <Minus className="w-4 h-4 text-yellow-400" />
                      )}
                      {area.trend === "up" && (
                        <ArrowUpRight className="w-4 h-4 text-orange-400" />
                      )}
                    </div>
                    <p className="text-sm text-dark-text leading-relaxed">
                      {area.reason}
                    </p>
                    {index < focus_areas.length - 1 && (
                      <div className="h-px bg-dark-border mt-6" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
                <p className="text-xs text-primary font-medium flex gap-2">
                  <Zap className="w-4 h-4" />
                  Tip: Focusing on these topics will significantly improve your
                  rating.
                </p>
              </div>
            </div>
          </div>

          {/* --- RIGHT PANEL: WEEKLY GRID --- */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold text-white mb-6">
              This Week's Plan
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {plan.map((day, index) => (
                <div
                  key={index}
                  className={`relative p-5 rounded-2xl border transition-all hover:-translate-y-1 duration-300 group
                                        ${
                                          day.isRest
                                            ? "bg-dark-bg border-dashed border-dark-border opacity-60"
                                            : "bg-dark-card border-dark-border hover:border-primary/50"
                                        }`}
                >
                  {/* Date Header */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-white">{day.day}</span>
                    <span className="text-xs font-medium text-dark-text bg-dark-bg px-2 py-1 rounded-md border border-dark-border">
                      {day.date}
                    </span>
                  </div>

                  {/* Content */}
                  {day.isRest ? (
                    <div className="flex flex-col items-center justify-center h-32 text-dark-text">
                      <CoffeeIcon className="w-8 h-8 mb-2 opacity-50" />
                      <span className="text-sm">Rest & Recovery</span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {day.tasks &&
                        day.tasks.map((task, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div
                              className={`mt-1.5 min-w-[4px] h-4 rounded-full ${
                                task.type === "learn"
                                  ? "bg-purple-500"
                                  : "bg-blue-500"
                              }`}
                            />

                            <div className="w-full">
                              {/* RENDER PROBLEM LINKS */}
                              {task.type === "problem_set" ? (
                                <div className="space-y-2">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-gray-400 font-medium">
                                      Recommended Problems
                                    </span>
                                    <span className="text-[10px] font-bold flex items-center gap-1 bg-dark-bg px-2 py-0.5 rounded text-slate-400 border border-dark-border">
                                      <Clock className="w-3 h-3" /> {task.time}
                                    </span>
                                  </div>
                                  <div className="flex flex-col gap-2">
                                    {task.problems.map((prob, idx) => (
                                      <a
                                        key={idx}
                                        href={prob.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-2 rounded-lg bg-dark-bg border border-dark-border hover:border-primary/50 group/link transition-all"
                                      >
                                        <span className="text-xs font-medium text-white truncate max-w-[150px]">
                                          {prob.title}
                                        </span>
                                        <ExternalLink className="w-3 h-3 text-slate-500 group-hover/link:text-primary" />
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              ) : task.type === "practice" ? (
                                // FALLBACK
                                <>
                                  <p className="text-sm text-gray-200 font-medium mb-1">
                                    Solve {task.count}
                                  </p>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-dark-text flex items-center gap-1 bg-dark-bg px-2 py-0.5 rounded border border-dark-border">
                                      <Code className="w-3 h-3" />{" "}
                                      {task.difficulty}
                                    </span>
                                    <span className="text-[10px] font-bold text-dark-text flex items-center gap-1 bg-dark-bg px-2 py-0.5 rounded border border-dark-border">
                                      <Clock className="w-3 h-3" /> {task.time}
                                    </span>
                                  </div>
                                </>
                              ) : (
                                // LEARN
                                <div>
                                  <p className="text-sm text-gray-200 font-medium mb-1">
                                    Learn Concepts
                                  </p>
                                  <p className="text-xs text-dark-text">
                                    {task.text}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  )}

                  {/* Footer / Focus */}
                  {!day.isRest && (
                    <div className="mt-5 pt-4 border-t border-dark-border">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] uppercase tracking-wider text-primary font-bold bg-primary/10 px-2 py-1 rounded">
                          Focus: {day.focus}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

const CoffeeIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <line x1="6" y1="1" x2="6" y2="4" />
    <line x1="10" y1="1" x2="10" y2="4" />
    <line x1="14" y1="1" x2="14" y2="4" />
  </svg>
);

export default Recommendations;
