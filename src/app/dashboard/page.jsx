// app/dashboard/page.js
"use client";
import DashboardLayout from "@/components/DashboardLayout";
import { FiUsers, FiBarChart2, FiCheckCircle, FiCalendar } from "react-icons/fi";
import CommunityCard from "@/components/CommunityCard";
import PollCard from "@/components/PollCard";
import { useSession } from "next-auth/react";


export default function DashboardPage() {
  // Mock data - replace with real data from your API
  const communities = [
    { id: 1, name: "Sunrise High School", type: "school", members: 1245, activePolls: 3 },
    { id: 2, name: "Greenwood Neighborhood", type: "community", members: 892, activePolls: 1 },
  ];

  const activePolls = [
    { id: 1, title: "Student Council Elections", community: "Sunrise High School", endDate: "2023-12-15", votes: 423 },
    { id: 2, title: "Park Renovation Proposal", community: "Greenwood Neighborhood", endDate: "2023-12-20", votes: 187 },
  ];

  const stats = [
    { name: "Total Communities", value: 2, icon: FiUsers },
    { name: "Active Polls", value: 4, icon: FiCheckCircle },
    { name: "Total Votes", value: 610, icon: FiBarChart2 },
    { name: "Upcoming Events", value: 2, icon: FiCalendar },
  ];

  const { data: session } = useSession();

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome{session?.user?.name ? ", " : ""}{session?.user?.name}</h1>
        <p className="text-indigo-200 text-lg">Here's what's happening with your communities.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gradient-to-br from-[#1b1735]/80 via-purple-900/40 to-[#251c4a]/80 p-6 rounded-xl shadow-sm border border-[#29244d]">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-indigo-600/30 text-indigo-200 mr-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-indigo-200 text-sm">{stat.name}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* My Communities */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white">My Communities</h2>
          <button className="text-indigo-300 hover:text-indigo-400 font-medium">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {communities.map(community => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </div>
      </div>

      {/* Active Polls */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white">Active Polls</h2>
          <button className="text-indigo-300 hover:text-indigo-400 font-medium">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 gap-6">
          {activePolls.map(poll => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </div>
      </div>
    </>
  );
}