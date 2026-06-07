"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NewProposalPage() {
  const router = useRouter();
  const [communities, setCommunities] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [expectedBenefits, setExpectedBenefits] = useState("");
  const [communityId, setCommunityId] = useState("");
  const [subgroup, setSubgroup] = useState("");
  const [priorityLevel, setPriorityLevel] = useState("Medium");
  const [estimatedCost, setEstimatedCost] = useState("");
  const [estimatedImpact, setEstimatedImpact] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/communities")
      .then(res => res.json())
      .then(data => {
        setCommunities(data);
        if (data.length > 0) setCommunityId(data[0]._id);
      });
  }, []);

  const selectedCommunity = communities.find(c => c._id === communityId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title, description, problemStatement, expectedBenefits,
          communityId, subgroup, priorityLevel, estimatedCost, estimatedImpact
        })
      });
      if (res.ok) {
        router.push("/dashboard/proposals");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-6">Create New Proposal</h1>
      <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Community</label>
          <select required value={communityId} onChange={(e) => setCommunityId(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2 [&>option]:bg-gray-800">
            {communities.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </div>

        {selectedCommunity?.subgroups?.length > 0 && (
          <div>
            <label className="block text-sm font-medium mb-1">Target Subgroup (Optional)</label>
            <select value={subgroup} onChange={(e) => setSubgroup(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2 [&>option]:bg-gray-800">
              <option value="">-- Global / All --</option>
              {selectedCommunity.subgroups.map((sg, i) => <option key={i} value={sg.name}>{sg.name}</option>)}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2 h-24" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Problem Statement</label>
            <textarea value={problemStatement} onChange={(e) => setProblemStatement(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Expected Benefits</label>
            <textarea value={expectedBenefits} onChange={(e) => setExpectedBenefits(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Priority Level</label>
            <select value={priorityLevel} onChange={(e) => setPriorityLevel(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2 [&>option]:bg-gray-800">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Estimated Cost</label>
            <input type="text" value={estimatedCost} onChange={(e) => setEstimatedCost(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Estimated Impact</label>
            <input type="text" value={estimatedImpact} onChange={(e) => setEstimatedImpact(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2" />
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded transition-colors disabled:opacity-50">
          {loading ? "Submitting..." : "Submit Proposal"}
        </button>
      </form>
    </div>
  );
}
