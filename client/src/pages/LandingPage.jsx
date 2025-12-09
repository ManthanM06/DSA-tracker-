import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AuthModal from "../components/AuthModal";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      setIsAuthOpen(true);
    }
  };

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* FIX: Updated background and text classes here */}
      <div className="relative flex w-full flex-col group/design-root overflow-x-hidden bg-slate-50 dark:bg-dark-bg font-display text-slate-900 dark:text-dark-textMain min-h-screen transition-colors duration-300">
        <div className="layout-container flex h-full grow flex-col">
          {/* --- Navigation Bar --- */}
          <div className="px-4 md:px-10 lg:px-20 xl:px-40 flex justify-center sticky top-0 z-50 bg-slate-50/80 dark:bg-dark-bg/80 backdrop-blur-sm transition-colors duration-300 border-b border-transparent dark:border-dark-border">
            <div className="layout-content-container flex flex-col w-full max-w-6xl">
              <header className="flex items-center justify-between whitespace-nowrap px-4 sm:px-10 py-3">
                <div className="flex items-center gap-4 text-slate-900 dark:text-white">
                  <div className="size-6 text-primary">
                    <svg
                      fill="none"
                      viewBox="0 0 48 48"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z"
                        fill="currentColor"
                      ></path>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M39.998 12.236C39.9944 12.2537 39.9875 12.2845 39.9748 12.3294C39.9436 12.4399 39.8949 12.5741 39.8346 12.7175C39.8168 12.7597 39.7989 12.8007 39.7813 12.8398C38.5103 13.7113 35.9788 14.9393 33.7095 15.4811C30.9875 16.131 27.6413 16.5217 24 16.5217C20.3587 16.5217 17.0125 16.131 14.2905 15.4811C12.0012 14.9346 9.44505 13.6897 8.18538 12.8168C8.17384 12.7925 8.16216 12.767 8.15052 12.7408C8.09919 12.6249 8.05721 12.5114 8.02977 12.411C8.00356 12.3152 8.00039 12.2667 8.00004 12.2612C8.00004 12.261 8 12.2607 8.00004 12.2612C8.00004 12.2359 8.0104 11.9233 8.68485 11.3686C9.34546 10.8254 10.4222 10.2469 11.9291 9.72276C14.9242 8.68098 19.1919 8 24 8C28.8081 8 33.0758 8.68098 36.0709 9.72276C37.5778 10.2469 38.6545 10.8254 39.3151 11.3686C39.9006 11.8501 39.9857 12.1489 39.998 12.236ZM4.95178 15.2312L21.4543 41.6973C22.6288 43.5809 25.3712 43.5809 26.5457 41.6973L43.0534 15.223C43.0709 15.1948 43.0878 15.1662 43.104 15.1371L41.3563 14.1648C43.104 15.1371 43.1038 15.1374 43.104 15.1371L43.1051 15.135L43.1065 15.1325L43.1101 15.1261L43.1199 15.1082C43.1276 15.094 43.1377 15.0754 43.1497 15.0527C43.1738 15.0075 43.2062 14.9455 43.244 14.8701C43.319 14.7208 43.4196 14.511 43.5217 14.2683C43.6901 13.8679 44 13.0689 44 12.2609C44 10.5573 43.003 9.22254 41.8558 8.2791C40.6947 7.32427 39.1354 6.55361 37.385 5.94477C33.8654 4.72057 29.133 4 24 4C18.867 4 14.1346 4.72057 10.615 5.94478C8.86463 6.55361 7.30529 7.32428 6.14419 8.27911C4.99695 9.22255 3.99999 10.5573 3.99999 12.2609C3.99999 13.1275 4.29264 13.9078 4.49321 14.3607C4.60375 14.6102 4.71348 14.8196 4.79687 14.9689C4.83898 15.0444 4.87547 15.1065 4.9035 15.1529C4.91754 15.1762 4.92954 15.1957 4.93916 15.2111L4.94662 15.223L4.95178 15.2312ZM35.9868 18.996L24 38.22L12.0131 18.996C12.4661 19.1391 12.9179 19.2658 13.3617 19.3718C16.4281 20.1039 20.0901 20.5217 24 20.5217C27.9099 20.5217 31.5719 20.1039 34.6383 19.3718C35.082 19.2658 35.5339 19.1391 35.9868 18.996Z"
                        fill="currentColor"
                      ></path>
                    </svg>
                  </div>
                  <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
                    DSA Tracker
                  </h2>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                  <div className="flex items-center gap-9">
                    <button
                      onClick={() => scrollToSection("why-this-tool")}
                      className="text-slate-800 dark:text-dark-text text-sm font-medium hover:text-primary transition-colors"
                    >
                      Why This Tool?
                    </button>
                    <button
                      onClick={() => scrollToSection("how-it-works")}
                      className="text-slate-800 dark:text-dark-text text-sm font-medium hover:text-primary transition-colors"
                    >
                      How It Works
                    </button>
                    <button
                      onClick={() => scrollToSection("features")}
                      className="text-slate-800 dark:text-dark-text text-sm font-medium hover:text-primary transition-colors"
                    >
                      Features
                    </button>
                    <button
                      onClick={() => scrollToSection("testimonials")}
                      className="text-slate-800 dark:text-dark-text text-sm font-medium hover:text-primary transition-colors"
                    >
                      Testimonials
                    </button>
                  </div>

                  {/* Toggle Theme Button */}
                  <button
                    onClick={toggleTheme}
                    className="flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-dark-card transition text-slate-800 dark:text-white"
                  >
                    <span className="material-symbols-outlined">
                      {isDarkMode ? "light_mode" : "dark_mode"}
                    </span>
                  </button>

                  {/* FIX: Replaced Link with Button trigger */}
                  <button
                    onClick={handleGetStarted}
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity"
                  >
                    <span className="truncate">
                      {user ? "Dashboard" : "Sign Up"}
                    </span>
                  </button>
                </div>

                {/* Mobile Menu Icon */}
                <div className="md:hidden flex items-center gap-4">
                  <button
                    onClick={toggleTheme}
                    className="text-slate-800 dark:text-white"
                  >
                    <span className="material-symbols-outlined">
                      {isDarkMode ? "light_mode" : "dark_mode"}
                    </span>
                  </button>
                  <span className="material-symbols-outlined text-slate-800 dark:text-dark-text">
                    menu
                  </span>
                </div>
              </header>
            </div>
          </div>

          <main className="px-4 md:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full max-w-6xl flex-1 gap-16 md:gap-24">
              {/* --- Hero Section --- */}
              <section>
                <div className="flex flex-col-reverse gap-8 px-4 py-10 lg:flex-row lg:items-center">
                  <div className="flex flex-col gap-6 text-center lg:text-left lg:w-1/2 lg:justify-center">
                    <div className="flex flex-col gap-4">
                      <h1 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tighter sm:text-5xl">
                        Master Your DSA Journey with Smart, Personalized
                        Insights
                      </h1>
                      <h2 className="text-slate-600 dark:text-dark-text text-base font-normal leading-normal sm:text-lg">
                        The ultimate tool to track your progress, identify
                        weaknesses, and create a personalized roadmap to success
                        in Data Structures and Algorithms.
                      </h2>
                    </div>
                    <div className="flex-wrap gap-4 flex justify-center lg:justify-start">
                      {/* FIX: Replaced Link with Button trigger */}
                      <button
                        onClick={handleGetStarted}
                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                      >
                        <span className="truncate">Get Started</span>
                      </button>

                      {/* FIX: Replaced Link with Button trigger */}
                      <button
                        onClick={handleGetStarted}
                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-slate-200 dark:bg-dark-card text-slate-800 dark:text-slate-200 text-base font-bold leading-normal tracking-[0.015em] hover:bg-slate-300 dark:hover:bg-dark-border transition-colors border border-transparent dark:border-dark-border"
                      >
                        <span className="truncate">Connect Your Profiles</span>
                      </button>
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2">
                    <img
                      className="w-full h-auto object-cover rounded-xl shadow-2xl shadow-primary/10 dark:shadow-primary/20 ring-1 ring-slate-200 dark:ring-dark-border"
                      alt="Dashboard Mockup"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEAI5FK6Itkx2HyCKchyTRjql9Twb6FOfPwBBVFxlStp3JT96i8NklR596DAGzL7rnqKahwuSty-1EuQYP_X9JlhBrvz30WJH7eZ4sR33wTnPz4lz_w-n8C-zICRLF5Bu7Oh00C7E2cFGzL_UrPbKJ_nZnrL4D7n5erQnzDut8V9eg6ZkFN8q6qrMN6oSBhNNsp0vwRzwAnnBre2S1-qve-9Y8kp6FRDdtQ-GrR1Pnhdhj0No9k4dTJ2_jTH59I-KLQTobKt9uTzj_"
                    />
                  </div>
                </div>
              </section>

              {/* --- Why This Tool? --- */}
              <section
                id="why-this-tool"
                className="flex flex-col gap-10 px-4 py-10"
              >
                <div className="flex flex-col gap-4 text-center items-center">
                  <h2 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight max-w-2xl sm:text-4xl">
                    Why This Tool?
                  </h2>
                  <p className="text-slate-600 dark:text-dark-text text-base font-normal leading-normal max-w-3xl">
                    Move beyond random practice. Our tool analyzes your coding
                    patterns across platforms to give you a clear view of your
                    strengths and weaknesses.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-0">
                  {/* Feature Card 1 */}
                  <div className="flex flex-1 gap-4 rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 flex-col shadow-lg shadow-slate-200/50 dark:shadow-none hover:border-primary/50 transition-colors">
                    <div className="text-primary">
                      <span className="material-symbols-outlined">
                        monitoring
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                        Track Your Progress
                      </h3>
                      <p className="text-slate-500 dark:text-dark-text text-sm font-normal leading-normal">
                        Visualize your journey with detailed stats and beautiful
                        charts.
                      </p>
                    </div>
                  </div>
                  {/* Feature Card 2 */}
                  <div className="flex flex-1 gap-4 rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 flex-col shadow-lg shadow-slate-200/50 dark:shadow-none hover:border-primary/50 transition-colors">
                    <div className="text-primary">
                      <span className="material-symbols-outlined">target</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                        Discover Weaknesses
                      </h3>
                      <p className="text-slate-500 dark:text-dark-text text-sm font-normal leading-normal">
                        Our AI identifies topics and patterns where you struggle
                        the most.
                      </p>
                    </div>
                  </div>
                  {/* Feature Card 3 */}
                  <div className="flex flex-1 gap-4 rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 flex-col shadow-lg shadow-slate-200/50 dark:shadow-none hover:border-primary/50 transition-colors">
                    <div className="text-primary">
                      <span className="material-symbols-outlined">
                        event_available
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                        Get Weekly Plans
                      </h3>
                      <p className="text-slate-500 dark:text-dark-text text-sm font-normal leading-normal">
                        Receive a custom-tailored practice plan every week to
                        stay on track.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* --- How It Works --- */}
              <section
                id="how-it-works"
                className="flex flex-col gap-10 px-4 py-10"
              >
                <div className="flex flex-col gap-4 text-center items-center">
                  <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                    How It Works
                  </h2>
                  <p className="text-slate-600 dark:text-dark-text text-base font-normal leading-normal max-w-3xl">
                    Get set up in minutes and start your personalized journey to
                    DSA mastery.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Steps cards... fixed dark classes */}
                  {["link", "cloud_upload", "pie_chart", "route"].map(
                    (icon, i) => (
                      <div
                        key={i}
                        className="flex flex-1 gap-4 rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card p-6 flex-col shadow-lg shadow-slate-200/50 dark:shadow-none hover:border-primary/50 transition-colors"
                      >
                        <div className="text-primary">
                          <span className="material-symbols-outlined">
                            {icon}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                            {
                              [
                                "Connect Your Profiles",
                                "Automatic Data Sync",
                                "Detailed Analysis",
                                "Personalized Roadmap",
                              ][i]
                            }
                          </h3>
                          <p className="text-slate-500 dark:text-dark-text text-sm font-normal leading-normal">
                            {
                              [
                                "Link your LeetCode, HackerRank, and other profiles in seconds.",
                                "We automatically fetch and update your submission history.",
                                "Our system processes your data to generate insightful analytics.",
                                "Get a clear, actionable plan to improve your skills effectively.",
                              ][i]
                            }
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* --- Dashboard Preview (Features) --- */}
              <section
                id="features"
                className="flex flex-col gap-10 px-4 py-10"
              >
                <div className="flex flex-col gap-4 text-center items-center">
                  <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                    See Your Progress Come to Life
                  </h2>
                  <p className="text-slate-600 dark:text-dark-text text-base font-normal leading-normal max-w-3xl">
                    Our dashboard provides a comprehensive overview of your
                    performance. Dive deep into your stats with intuitive
                    visualizations.
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {/* Images with ring for better dark mode definition */}
                  {[
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCbF-jQcMDeX4c7w2_5OnyAJQ1bwTClSORWqIutmLmCKjrcygX5qbafGzJsLc71lu4CCz_Trq8h6F1i3YL6qDee8znThtj2M95z5sV225zp4SUEtDGqjjpjzLR2QZDw2WAhk9JltqXDaWDKqNtGDFtUchJcFdTsp3kNgiUAyT6wKOs-VgJs44DUMnEhtbu4TToCPP4diStcHzG8H3MDfNIYo6ywgCGUIitTV5nkIvn_czgbCFkrz1uB04YqoClId4rU7x2eZdzezK1x",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuD6mkpUcMvgXkTGQSQ-8q3sFeFJ19s1EpefkOPXHM02crLJRNlo9IBGBIFqsFVrzjpyo2jukTtWqQ911-2e6REdZhg2sbbSsgghA7x_gBEGhakFL0-JfAtyI57nRTaIWiZBK3zTgvF2aG7nzDyZs1qKu_K-blAHfDaXvnvRq0gx6ukbQmQNgIgUJt9AHefGe8ofB5iLagw32bF6v_KVPCbVS3xEs4Htm8i0LVPxs8ZJqeTDxOqoNKGFHsOq0ezBDbVQRLGpJgIRAvGY",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDXiZpfy0FDLjrJQ-aaxiy7G_68gLrweveUV9arOga85tuv0hwP5MExUKuRt79sZYOMZgiIO5nYPmo0PtPFoi9PuKKQh9ms16pUAY4mJ_WiIgF6eDBRBD4568EPCObUM4s2VIRAuEHZnEBbIOCQbtLXSic7xiOi9e9xVeBiKC_v9g40uhmLpGxYz4i2zD6j3oa5vOkZrsHrPYEgaaTmh41T-OKIxNArgGTK8mDMxYlocwbj9OsnWzUoZ6tD1dhvBXe_y2ejlAxDpLKe",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuC5huE0uLO6kqPP3YIJ3FKMeEPIuMDmbgO8RQ6PVt1tWDA8f4IYjFpxqe3XmR5e_u77SXM5JYuuF4GKBBhuHfEixHax6o-Dfo6Gy-nHQjXjeUI1HYybVd1hra7s1QXCoD6yJAXna3I8VjhBo8ey1esW7uiSThNOTQG52TQvP8nkhqvhF4Z6sXd6vYG2emypRmGqGXSLD06LK62U7JOR8DIZpOd2AjFO4ZEst3xvBeQOKiE7AasNIiEkivr9OdBYJds-FoOHqLcqm4C2",
                  ].map((src, i) => (
                    <img
                      key={i}
                      className="rounded-xl w-full h-auto object-cover shadow-lg shadow-slate-200/50 dark:shadow-none ring-1 ring-slate-200 dark:ring-dark-border"
                      src={src}
                    />
                  ))}
                  <img
                    className="rounded-xl w-full h-auto object-cover col-span-2 shadow-lg shadow-slate-200/50 dark:shadow-none ring-1 ring-slate-200 dark:ring-dark-border"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtD3-KHoDWGizoPZS9dO0wOOaJKlJzJ8rJNb_IzpR6Jb3FCwgaMPxsDj-DU0WJU5Q0PZZrIDkOpGxEAc7z2B91IdlzfcNpwG7zrnFF25BJ3PoYJBwJsOrtwn1hRb9Zob_so9A-fS0kVott5xu-lzhP0QBKvoZtUnGhtjoQhx4VIkaL6WpluS-eVHLZ7dPezhScBc2VcrsTkrsP1hbxnpLxJXxk9WXhP4RSMwtVc5SZD6BF3JTFn_gg7l06HYP8TGwlaNSmSaALIHhX"
                  />
                </div>
              </section>

              {/* --- All The Tools --- */}
              <section
                id="all-tools"
                className="flex flex-col gap-10 px-4 py-10"
              >
                <div className="flex flex-col gap-4 text-center items-center">
                  <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                    All The Tools You Need to Succeed
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    "analytics",
                    "psychology",
                    "checklist",
                    "sync",
                    "local_fire_department",
                    "history",
                  ].map((icon, index) => {
                    const titles = [
                      "Topic-wise Analytics",
                      "AI Weakness Detection",
                      "Personal Roadmap",
                      "Multi-Platform Sync",
                      "Daily Streaks & Goals",
                      "Detailed Submission History",
                    ];
                    return (
                      <div
                        key={index}
                        className="flex gap-4 rounded-xl p-6 items-center bg-slate-100 dark:bg-dark-card border border-transparent dark:border-dark-border"
                      >
                        <div className="text-primary">
                          <span className="material-symbols-outlined">
                            {icon}
                          </span>
                        </div>
                        <p className="text-slate-800 dark:text-slate-300 font-medium">
                          {titles[index]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* --- Testimonials --- */}
              <section
                id="testimonials"
                className="flex flex-col gap-10 px-4 py-10"
              >
                <div className="flex flex-col gap-4 text-center items-center">
                  <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                    Loved by Developers Worldwide
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    {
                      name: "Sarah J.",
                      role: "Software Engineer",
                      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOp8lIGqM5JAnUChTmIhbEzOB-OKa6esLp3v2Mc8hBblG0WAUidgDwGDi2LipB8wLXQFXACOgea6J4fJo8ZzpOpaV58FxGyor5zji7rqSCliT1kqJ4V7eFLMNImXQhiItQCBo0B4nAYxZ-7wXtgh1DPw6NGvLF506NbPR5NPDq8j33wTmNgyqJIM_ycXNL3ywHysrvF5BXYMnp7LW4SQqgCbYBSQqLPf19zSwUpAhmRUPcQMpn8QZ11fNNAQ0HpeqHMsQMTyKbyND_",
                      text: "This tool was a game-changer for my interview prep. The weakness detection is scarily accurate.",
                    },
                    {
                      name: "Michael K.",
                      role: "FAANG Engineer",
                      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAl4Z2TjUDWk0NAbJL_TeEi1IJCrn52Gio6W_GNv5dusyMLW8VDtCvkdlNnPHe7WgTeFMi5vtO1a36FSciaisFlA7ENMjG3KadBfvtteZAOE-1-U63kk9IAdWrOYL8osn6bDVgyHJaYvtjF9n12hXnn6PARJNspr-Hqyc7LPXqZtnjMw2FF9lyROk0sHsseUwOqKfz53nLu8WyjPWu6MiihM06LFqyi7C7fkFbfTXr5m9_NJMt4ZKnmddns6XzqKDLd7iEtnunHS-UF",
                      text: "I love the dashboard. Seeing my progress visualized with the heatmap kept me motivated every single day.",
                    },
                    {
                      name: "Emily R.",
                      role: "CS Student",
                      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrp8FKZ5uQbnI_omkfdfAISYmIW7gLFYT7fdgg6RudaITE8vJoRXPm68-_5hoiLA0ZSwZ-r1sm9bkCXWskKuNGgQeUIv3exwEadmF4sMA6bchny9xZnxy7tm-UI9DEDHt3tB_WisL646XEujSMxeKKcVFpx4bJFCllV5npzg5QLwS-otYg34Iz3LrYLmm9pNSXdvW2YivfFz0XTXJQSswwcyx_vVCq8k78PfsTglNjZHfgCRpSutDJCtGrfluzMGoCYzbcFnJs7GsJ",
                      text: "The personalized roadmap feature is incredible. It's like having a personal tutor guiding you.",
                    },
                  ].map((person, i) => (
                    <div
                      key={i}
                      className="flex flex-col gap-4 rounded-xl p-6 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-lg shadow-slate-200/50 dark:shadow-none"
                    >
                      <p className="text-slate-600 dark:text-dark-text">
                        "{person.text}"
                      </p>
                      <div className="flex items-center gap-3">
                        <img
                          className="w-10 h-10 rounded-full"
                          src={person.img}
                          alt={person.name}
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {person.name}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-dark-text">
                            {person.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* --- Call to Action --- */}
              <section className="px-4 py-10 mb-10">
                <div className="bg-primary/10 dark:bg-primary/20 rounded-xl p-8 md:p-16 text-center flex flex-col items-center gap-6 border border-primary/20">
                  <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                    Ready to Start Your Journey?
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 max-w-xl">
                    Stop guessing and start improving. Get access to powerful
                    analytics and a personalized plan to conquer DSA once and
                    for all.
                  </p>

                  {/* FIX: Replaced Link with Button trigger */}
                  <button
                    onClick={handleGetStarted}
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                  >
                    <span className="truncate">Start Now for Free</span>
                  </button>
                </div>
              </section>
            </div>
          </main>

          <footer className="px-4 md:px-10 lg:px-20 xl:px-40 flex justify-center py-5 border-t border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
            <div className="w-full max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-sm text-slate-500 dark:text-dark-text">
              <div className="flex items-center gap-4">
                <a className="hover:text-primary transition-colors" href="#">
                  About
                </a>
                <a className="hover:text-primary transition-colors" href="#">
                  Contact
                </a>
                <a className="hover:text-primary transition-colors" href="#">
                  GitHub
                </a>
              </div>
              <div>
                <p>Made with ❤️ by Manthan</p>
              </div>
            </div>
          </footer>
        </div>
      </div>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
};

export default LandingPage;
