"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FiPlus, FiUsers, FiSettings } from "react-icons/fi";

export default function CommunitiesPage() {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/communities")
      .then(res => res.json())
      .then(data => {
        setCommunities(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-white text-center py-10">Loading communities...</div>;

  return (
    <div className="max-w-5xl mx-auto text-white">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Communities</h1>
        <Link href="/dashboard/communities/new" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center transition">
          <FiPlus className="mr-2" /> Create Community
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communities.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white/5 rounded-xl border border-white/10">
            <FiUsers className="mx-auto h-12 w-12 text-indigo-300 mb-4" />
            <h3 className="text-xl font-medium mb-2">No Communities Found</h3>
            <p className="text-gray-400 mb-6">You aren't a member of any communities yet.</p>
            <Link href="/dashboard/communities/new" className="inline-flex bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg items-center transition">
              Create Your First Community
            </Link>
          </div>
        ) : (
          communities.map(community => (
            <div key={community._id} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl hover:bg-white/15 transition flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white line-clamp-1">{community.name}</h3>
                <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded text-xs font-medium uppercase border border-indigo-500/30">
                  {community.type}
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-3">
                {community.description || "No description provided."}
              </p>
              
              <div className="flex gap-2 mt-auto border-t border-white/10 pt-4">
                <Link href={`/dashboard/communities/${community._id}`} className="flex-1 text-center bg-indigo-600/80 hover:bg-indigo-600 text-white py-2 rounded-lg text-sm transition font-medium">
                  View Proposals
                </Link>
                <Link href={`/dashboard/communities/${community._id}/admin`} className="flex-1 text-center bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2 rounded-lg text-sm transition flex justify-center items-center">
                  <FiSettings className="mr-2" /> Manage
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}