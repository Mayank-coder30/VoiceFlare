"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { FiThumbsUp, FiThumbsDown, FiMinusCircle } from "react-icons/fi";

export default function ProposalDetailPage() {
  const params = useParams();
  const [proposal, setProposal] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [userVote, setUserVote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/proposals/${params.id}`)
      .then(res => res.json())
      .then(data => {
        setProposal(data);
        setLoading(false);
      });
      
    fetch(`/api/proposals/${params.id}/comments`)
      .then(res => res.json())
      .then(data => setComments(data));

    fetch(`/api/proposals/${params.id}/vote`)
      .then(res => res.json())
      .then(data => {
        if (data && data.voteType) setUserVote(data.voteType);
      });
  }, [params.id]);

  const handleVote = async (voteType) => {
    try {
      await fetch(`/api/proposals/${params.id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voteType })
      });
      if (res.ok) {
        setUserVote(voteType);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      const res = await fetch(`/api/proposals/${params.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newComment })
      });
      if (res.ok) {
        const c = await res.json();
        // Optimistic UI update or re-fetch
        setComments([...comments, { ...c, userId: { name: "You" } }]);
        setNewComment("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;
  if (!proposal) return <div className="text-white">Proposal not found</div>;

  return (
    <div className="max-w-5xl mx-auto text-white grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-xl">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold">{proposal.title}</h1>
            <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm font-medium border border-indigo-500/30">
              {proposal.stage}
            </span>
          </div>
          
          <div className="flex gap-4 text-sm text-gray-400 mb-6 border-b border-white/10 pb-4">
            <span>By: <strong className="text-white">{proposal.creatorId?.name || "Unknown"}</strong></span>
            <span>Priority: <strong className="text-white">{proposal.priorityLevel}</strong></span>
            {proposal.subgroup && <span>Subgroup: <strong className="text-white">{proposal.subgroup}</strong></span>}
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2 text-indigo-200">Description</h3>
              <p className="text-gray-300 whitespace-pre-wrap">{proposal.description}</p>
            </div>
            
            {proposal.problemStatement && (
              <div>
                <h3 className="text-lg font-semibold mb-2 text-indigo-200">Problem Statement</h3>
                <p className="text-gray-300">{proposal.problemStatement}</p>
              </div>
            )}
            
            {proposal.expectedBenefits && (
              <div>
                <h3 className="text-lg font-semibold mb-2 text-indigo-200">Expected Benefits</h3>
                <p className="text-gray-300">{proposal.expectedBenefits}</p>
              </div>
            )}
          </div>
        </div>

        {/* Discussion Forum */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-6">Community Discussion</h2>
          
          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
            {comments.length === 0 ? (
              <p className="text-gray-400 italic">No comments yet. Be the first to start the discussion!</p>
            ) : (
              comments.map(c => (
                <div key={c._id} className="bg-black/20 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-sm">{c.userId?.name || "User"}</span>
                    <span className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{c.content}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleComment} className="flex gap-2">
            <input 
              type="text" 
              value={newComment} 
              onChange={(e) => setNewComment(e.target.value)} 
              placeholder="Add your thoughts..." 
              className="flex-1 bg-black/20 border border-white/20 rounded-lg p-3 text-sm focus:outline-none focus:border-indigo-500"
            />
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-medium transition">
              Post
            </button>
          </form>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-[#1b1735]/80 via-purple-900/40 to-[#251c4a]/80 backdrop-blur-md border border-indigo-500/30 p-6 rounded-xl sticky top-28">
          <h2 className="text-xl font-bold mb-6 text-center">Cast Your Vote</h2>
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => handleVote("Yes")} 
              className={`flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${userVote === "Yes" ? "bg-emerald-500 text-white ring-2 ring-emerald-300" : "bg-emerald-600/80 hover:bg-emerald-500 text-white/90"}`}
            >
              <FiThumbsUp /> {userVote === "Yes" ? "You Voted Yes" : "Yes, I support this"}
            </button>
            <button 
              onClick={() => handleVote("No")} 
              className={`flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${userVote === "No" ? "bg-rose-500 text-white ring-2 ring-rose-300" : "bg-rose-600/80 hover:bg-rose-500 text-white/90"}`}
            >
              <FiThumbsDown /> {userVote === "No" ? "You Voted No" : "No, I oppose this"}
            </button>
            <button 
              onClick={() => handleVote("Abstain")} 
              className={`flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${userVote === "Abstain" ? "bg-gray-500 text-white ring-2 ring-gray-300" : "bg-gray-600/80 hover:bg-gray-500 text-white/90"}`}
            >
              <FiMinusCircle /> {userVote === "Abstain" ? "You Abstained" : "Abstain"}
            </button>
          </div>
          <p className="text-xs text-center text-gray-400 mt-4">
            Your vote is recorded securely. You can change your vote while the poll is active.
          </p>
        </div>
      </div>
    </div>
  );
}
