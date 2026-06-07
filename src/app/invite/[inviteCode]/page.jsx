"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { FiUsers, FiCheckCircle } from "react-icons/fi";

export default function InvitePage() {
  const { inviteCode } = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  
  const [community, setCommunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`/api/communities/join/${inviteCode}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) setError(data.error);
        else setCommunity(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch community details");
        setLoading(false);
      });
  }, [inviteCode]);

  const handleJoin = async () => {
    if (status === "unauthenticated") {
      signIn();
      return;
    }
    
    setJoining(true);
    try {
      const res = await fetch(`/api/communities/join/${inviteCode}`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push(`/dashboard`), 2000);
      } else {
        setError(data.error || "Failed to join community");
      }
    } catch (err) {
      setError("An error occurred");
    } finally {
      setJoining(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">Loading invite...</div>;

  if (error && !community) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="bg-white/10 p-8 rounded-xl border border-red-500/30 text-center max-w-md">
          <h1 className="text-2xl font-bold text-red-400 mb-2">Invalid Invite</h1>
          <p className="text-gray-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-indigo-900 px-4">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-center max-w-md w-full shadow-2xl">
        <div className="w-16 h-16 bg-indigo-600/30 rounded-full flex items-center justify-center mx-auto mb-6 border border-indigo-500/50">
          <FiUsers className="w-8 h-8 text-indigo-300" />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">{community.name}</h1>
        <p className="text-indigo-300 text-sm font-semibold uppercase tracking-wider mb-4">{community.type}</p>
        
        {community.description && (
          <p className="text-gray-300 text-sm mb-8 line-clamp-3">
            {community.description}
          </p>
        )}

        {success ? (
          <div className="bg-green-500/20 border border-green-500/50 text-green-300 p-4 rounded-lg flex items-center justify-center">
            <FiCheckCircle className="mr-2" /> Successfully joined! Redirecting...
          </div>
        ) : (
          <div>
            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <button 
              onClick={handleJoin} 
              disabled={joining}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/50 disabled:opacity-50"
            >
              {joining ? "Joining..." : (status === "unauthenticated" ? "Login to Join" : "Join Community")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
