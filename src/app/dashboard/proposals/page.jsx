"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";

export default function ProposalsPage() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/proposals")
      .then(res => res.json())
      .then(data => {
        setProposals(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div className="text-white max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Proposals</h1>
        <Link href="/dashboard/proposals/new" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center transition">
          <FiPlus className="mr-2" /> New Proposal
        </Link>
      </div>

      <div className="space-y-4">
        {proposals.length === 0 ? (
          <div className="text-center py-10 bg-white/5 rounded-xl border border-white/10">
            <p className="text-indigo-200">No proposals found.</p>
          </div>
        ) : (
          proposals.map(proposal => (
            <Link href={`/dashboard/proposals/${proposal._id}`} key={proposal._id} className="block bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl hover:bg-white/15 transition">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-white">{proposal.title}</h3>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-medium border border-indigo-500/30">
                  {proposal.stage}
                </span>
              </div>
              <p className="text-gray-300 text-sm mb-4 line-clamp-2">{proposal.description}</p>
              <div className="flex gap-4 text-xs text-gray-400">
                <span>Priority: <strong className="text-white">{proposal.priorityLevel}</strong></span>
                {proposal.subgroup && <span>Subgroup: <strong className="text-white">{proposal.subgroup}</strong></span>}
                <span>By: <strong className="text-white">{proposal.creatorId?.name || proposal.creatorId?.email}</strong></span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
