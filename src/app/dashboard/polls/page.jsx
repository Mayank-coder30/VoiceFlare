"use client";
import { useState, useEffect } from "react";
import PollCard from "@/components/PollCard";

export default function PollsPage() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/proposals?stage=Voting")
      .then(res => res.json())
      .then(data => {
        setPolls(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-white text-center py-10">Loading active polls...</div>;

  return (
    <div className="max-w-5xl mx-auto text-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Active Polls</h1>
        <p className="text-indigo-200">Participate in ongoing community decisions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {polls.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-400 bg-white/5 rounded-xl border border-white/10">
            No active polls across your communities right now.
          </div>
        ) : (
          polls.map(poll => (
            <PollCard key={poll._id} poll={poll} />
          ))
        )}
      </div>
    </div>
  );
}