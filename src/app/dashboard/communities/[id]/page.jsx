"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FiUsers, FiPlusCircle, FiSettings } from "react-icons/fi";
import PollCard from "@/components/PollCard";

export default function CommunityDetailPage() {
  const params = useParams();
  const [community, setCommunity] = useState(null);
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/communities/${params.id}`)
      .then(res => res.json())
      .then(data => {
        setCommunity(data);
        return fetch(`/api/proposals?communityId=${params.id}`);
      })
      .then(res => res.json())
      .then(data => {
        setProposals(data);
        setLoading(false);
      });
  }, [params.id]);

  if (loading) return <div className="text-white text-center py-10">Loading community...</div>;
  if (!community) return <div className="text-white text-center py-10">Community not found</div>;

  return (
    <div className="max-w-5xl mx-auto text-white">
      {/* Community Header */}
      <div className="bg-gradient-to-r from-indigo-900/60 to-purple-900/60 p-8 rounded-2xl mb-8 border border-white/10 shadow-xl backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <Link href={`/dashboard/communities/${community._id}/admin`} className="text-indigo-300 hover:text-white transition flex items-center text-sm bg-black/20 px-3 py-1.5 rounded-lg border border-white/10">
            <FiSettings className="mr-2" /> Admin Panel
          </Link>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mt-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{community.name}</h1>
            <p className="text-indigo-200 uppercase text-xs font-bold tracking-wider mb-4">{community.type}</p>
            <p className="text-gray-300 max-w-2xl">{community.description}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="flex items-center justify-center text-indigo-300 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
              <FiUsers className="mr-2" /> 
              <span>{community.members?.length || 0} Members</span>
            </div>
            <Link 
              href={`/dashboard/proposals/new?communityId=${community._id}`} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center justify-center transition font-medium whitespace-nowrap"
            >
              <FiPlusCircle className="mr-2" /> New Proposal
            </Link>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Community Proposals</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {proposals.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-400 bg-white/5 rounded-xl border border-white/10">
            No proposals have been created in this community yet.
          </div>
        ) : (
          proposals.map(proposal => (
            <PollCard key={proposal._id} poll={proposal} />
          ))
        )}
      </div>
    </div>
  );
}
