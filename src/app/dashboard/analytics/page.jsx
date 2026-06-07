"use client";
import { FiPieChart, FiTrendingUp, FiUsers, FiActivity } from "react-icons/fi";

export default function AnalyticsPage() {
  return (
    <div className="max-w-5xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-8">Platform Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Votes Cast", value: "8,241", icon: FiPieChart, color: "text-blue-400" },
          { label: "Active Proposals", value: "142", icon: FiActivity, color: "text-green-400" },
          { label: "Community Members", value: "3,092", icon: FiUsers, color: "text-purple-400" },
          { label: "Engagement Rate", value: "68%", icon: FiTrendingUp, color: "text-rose-400" },
        ].map((stat, i) => (
          <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`text-3xl ${stat.color}`} />
              <span className="text-2xl font-bold">{stat.value}</span>
            </div>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl border border-white/20 h-96 flex flex-col items-center justify-center text-gray-400">
        <FiPieChart className="text-6xl text-indigo-500/50 mb-4" />
        <h2 className="text-xl font-semibold text-white mb-2">Detailed Analytics Engine</h2>
        <p>Full chart visualizations will be enabled in the final production release.</p>
      </div>
    </div>
  );
}
