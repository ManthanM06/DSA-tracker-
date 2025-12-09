import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import { Tooltip } from "react-tooltip";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Sector,
  Label,
} from "recharts";
import { AlertCircle } from "lucide-react";

const Insights = () => {
  const [data, setData] = useState(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const stored = localStorage.getItem("dsa-user-stats");
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  if (!data)
    return (
      <Layout>
        <div className="p-8 text-white">Loading data...</div>
      </Layout>
    );

  const { stats } = data;
  const coreData = stats.data || stats;

  // --- 1. HEATMAP DATA ---
  const processHeatmap = () => {
    const heatmapRaw = {
      ...(coreData.leetcode?.heatmap || {}),
      ...(coreData.codeforces?.analytics?.heatmap || {}),
    };

    const processed = [];
    Object.entries(heatmapRaw).forEach(([ts, count]) => {
      const date = new Date(parseInt(ts) * 1000).toISOString().split("T")[0];
      const existing = processed.find((d) => d.date === date);
      if (existing) {
        existing.count += count;
      } else {
        processed.push({ date, count });
      }
    });
    return processed;
  };
  const heatmapData = processHeatmap();

  // --- 2. RADAR CHART DATA ---
  const processRadar = () => {
    const topics = {
      ...(coreData.leetcode?.topics || {}),
      ...(coreData.codeforces?.analytics?.topics || {}),
    };

    return Object.entries(topics)
      .map(([topic, count]) => ({ subject: topic, A: count, fullMark: 150 }))
      .sort((a, b) => b.A - a.A)
      .slice(0, 6);
  };
  const radarData = processRadar();

  // --- 3. PIE CHART DATA ---
  const lcStats = coreData.leetcode?.stats || {};
  const pieData = [
    { name: "Easy", value: lcStats.easy_solved || 0, color: "#106931ff" },
    { name: "Medium", value: lcStats.medium_solved || 0, color: "#9f8125ff" },
    { name: "Hard", value: lcStats.hard_solved || 0, color: "#831818ff" },
  ];

  const totalProblems = pieData.reduce((acc, item) => acc + item.value, 0);

  // --- INTERACTION HANDLERS ---
  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const renderActiveShape = (props) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, payload } =
      props;

    return (
      <g>
        <text
          x={cx}
          y={cy}
          dy={-10}
          textAnchor="middle"
          fill="#fff"
          className="text-3xl font-bold font-display"
        >
          {payload.value}
        </text>
        <text
          x={cx}
          y={cy}
          dy={20}
          textAnchor="middle"
          fill="#94a3b8"
          className="text-sm font-medium uppercase tracking-wider"
        >
          {payload.name}
        </text>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius + 8} // Enlarge on hover
          startAngle={startAngle}
          endAngle={endAngle}
          fill={payload.color}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 10}
          outerRadius={outerRadius + 12}
          fill={payload.color}
        />
      </g>
    );
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Deep Insights</h1>
          <p className="text-dark-text">
            Visualize your coding patterns and skill distribution.
          </p>
        </div>

        {/* HEATMAP */}
        <div className="bg-dark-card border border-dark-border p-6 rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Submission Consistency
          </h3>
          <div className="w-full overflow-x-auto pb-2">
            <div className="min-w-[800px]">
              <CalendarHeatmap
                startDate={
                  new Date(new Date().setFullYear(new Date().getFullYear() - 1))
                }
                endDate={new Date()}
                values={heatmapData}
                classForValue={(value) => {
                  if (!value)
                    return "fill-dark-bg stroke-dark-border stroke-1 opacity-20";
                  if (value.count >= 5) return "fill-primary";
                  if (value.count >= 3) return "fill-primary/70";
                  if (value.count >= 1) return "fill-primary/40";
                  return "fill-dark-bg";
                }}
                tooltipDataAttrs={(value) => {
                  return {
                    "data-tooltip-id": "heatmap-tooltip",
                    "data-tooltip-content": value.date
                      ? `${value.date}: ${value.count} submissions`
                      : "No activity",
                  };
                }}
                showWeekdayLabels={true}
              />
              <Tooltip
                id="heatmap-tooltip"
                style={{
                  backgroundColor: "#1e293b",
                  color: "#fff",
                  borderRadius: "8px",
                }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* RADAR CHART */}
          <div className="bg-dark-card border border-dark-border p-6 rounded-2xl flex flex-col items-center justify-center">
            <h3 className="text-xl font-bold text-white mb-2 self-start w-full">
              Skill Distribution
            </h3>
            <p className="text-sm text-dark-text mb-4 self-start">
              Your strongest topic areas
            </p>

            <div className="w-full h-[300px]">
              {radarData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    outerRadius="80%"
                    data={radarData}
                  >
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: "#94a3b8", fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, "auto"]}
                      tick={false}
                      axisLine={false}
                    />
                    <Radar
                      name="Problems"
                      dataKey="A"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      fill="#3b82f6"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500">
                  <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
                  <p>Not enough topic data yet</p>
                </div>
              )}
            </div>
          </div>

          {/* PIE CHART */}
          <div className="bg-dark-card border border-dark-border p-6 rounded-2xl flex flex-col items-center justify-center">
            <h3 className="text-xl font-bold text-white mb-2 self-start w-full">
              Difficulty Breakdown
            </h3>
            <p className="text-sm text-dark-text mb-4 self-start">
              LeetCode problem distribution
            </p>

            <div className="w-full h-[300px] relative">
              {activeIndex === -1 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                  <span className="text-4xl font-bold text-white font-display">
                    {totalProblems}
                  </span>
                  <span className="text-sm font-medium text-slate-400 uppercase tracking-wider mt-1">
                    Total
                  </span>
                </div>
              )}

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    onMouseEnter={onPieEnter}
                    onMouseLeave={() => setActiveIndex(-1)}
                    activeIndex={activeIndex}
                    activeShape={renderActiveShape}
                    stroke="none"
                    cursor="pointer"
                  >
                    {pieData.map((entry, index) => {
                      const isHovered = index === activeIndex;
                      const isAnyHovered = activeIndex !== -1;

                      return (
                        <Cell
                          key={`cell-${index}`}
                          fill="transparent"
                          stroke={entry.color}
                          strokeWidth={isHovered ? 0 : 4}
                          // Dim non-hovered slices
                          strokeOpacity={isAnyHovered && !isHovered ? 0.1 : 1}
                          className="transition-all duration-300 ease-in-out"
                        />
                      );
                    })}
                  </Pie>
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                    formatter={(value, entry) => (
                      <span
                        style={{
                          color: "#94a3b8",
                          fontWeight: 500,
                          marginLeft: 5,
                        }}
                      >
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Insights;
