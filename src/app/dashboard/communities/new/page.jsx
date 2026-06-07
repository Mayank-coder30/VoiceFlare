"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiPlus, FiTrash2 } from "react-icons/fi";

export default function NewCommunityPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("corporate");
  const [subgroups, setSubgroups] = useState([{ name: "", description: "" }]);
  const [restrictVoting, setRestrictVoting] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAddSubgroup = () => setSubgroups([...subgroups, { name: "", description: "" }]);
  const handleRemoveSubgroup = (index) => setSubgroups(subgroups.filter((_, i) => i !== index));
  const handleSubgroupChange = (index, field, value) => {
    const updated = [...subgroups];
    updated[index][field] = value;
    setSubgroups(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/communities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          type,
          subgroups: subgroups.filter(s => s.name.trim()),
          settings: { restrictVotingToSubgroup: restrictVoting }
        })
      });
      if (res.ok) {
        const data = await res.json();
        router.push(`/dashboard/communities/${data._id}/admin`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-6">Create New Community</h1>
      <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Community Name</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-black/20 border border-white/20 rounded p-2 [&>option]:bg-gray-800">
            <option value="corporate">Corporate</option>
            <option value="school">School / College</option>
            <option value="society">Society</option>
            <option value="panchayat">Panchayat</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="border-t border-white/20 pt-4">
          <h2 className="text-xl font-semibold mb-2">Subgroups (Departments, Classes, Wards)</h2>
          {subgroups.map((sg, i) => (
            <div key={i} className="flex gap-4 mb-2 items-center">
              <input type="text" placeholder="Name" value={sg.name} onChange={(e) => handleSubgroupChange(i, 'name', e.target.value)} className="flex-1 bg-black/20 border border-white/20 rounded p-2" />
              <input type="text" placeholder="Description (optional)" value={sg.description} onChange={(e) => handleSubgroupChange(i, 'description', e.target.value)} className="flex-1 bg-black/20 border border-white/20 rounded p-2" />
              {subgroups.length > 1 && (
                <button type="button" onClick={() => handleRemoveSubgroup(i)} className="p-2 text-red-400 hover:text-red-300"><FiTrash2 /></button>
              )}
            </div>
          ))}
          <button type="button" onClick={handleAddSubgroup} className="text-sm flex items-center text-indigo-300 hover:text-indigo-200 mt-2"><FiPlus className="mr-1" /> Add Subgroup</button>
        </div>

        <div className="border-t border-white/20 pt-4">
          <h2 className="text-xl font-semibold mb-2">Settings</h2>
          <label className="flex items-center space-x-2">
            <input type="checkbox" checked={restrictVoting} onChange={(e) => setRestrictVoting(e.target.checked)} className="form-checkbox text-indigo-500 rounded bg-black/20 border-white/20" />
            <span>Restrict users to vote only within their assigned subgroup</span>
          </label>
        </div>

        <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded transition-colors disabled:opacity-50">
          {loading ? "Creating..." : "Create Community"}
        </button>
      </form>
    </div>
  );
}
