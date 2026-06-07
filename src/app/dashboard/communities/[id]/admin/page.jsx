"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { FiCopy, FiMail, FiSearch, FiUserPlus, FiCheck, FiShield } from "react-icons/fi";

export default function CommunityAdminPage() {
  const [community, setCommunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inviteEmail, setInviteEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState("");
  const [copied, setCopied] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchStatus, setSearchStatus] = useState("");
  const params = useParams();

  useEffect(() => {
    fetchCommunity();
  }, [params.id]);

  const fetchCommunity = () => {
    fetch(`/api/communities/${params.id}`)
      .then(res => res.json())
      .then(data => {
        setCommunity(data);
        setLoading(false);
      });
  };

  const handleCopyLink = () => {
    if (!community?.inviteCode) return;
    const link = `${window.location.origin}/invite/${community.inviteCode}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!inviteEmail) return;
    setEmailStatus("Sending...");
    try {
      const res = await fetch(`/api/communities/${params.id}/invite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inviteEmail })
      });
      const data = await res.json();
      if (res.ok) {
        setEmailStatus("Sent successfully!");
        setInviteEmail("");
        // If community didn't have an invite code before, it does now.
        fetchCommunity(); 
      } else {
        setEmailStatus(data.error || "Failed to send");
      }
    } catch (err) {
      setEmailStatus("Error sending email");
    }
    setTimeout(() => setEmailStatus(""), 3000);
  };

  const handleSearch = async (e) => {
    setSearchQuery(e.target.value);
    if (e.target.value.length < 2) {
      setSearchResults([]);
      return;
    }
    try {
      const res = await fetch(`/api/users/search?q=${e.target.value}`);
      const data = await res.json();
      setSearchResults(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddMember = async (userId) => {
    setSearchStatus("Adding...");
    try {
      const res = await fetch(`/api/communities/${params.id}/members`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId })
      });
      if (res.ok) {
        setSearchStatus("Added!");
        setSearchQuery("");
        setSearchResults([]);
        fetchCommunity(); // refresh member list
      } else {
        const data = await res.json();
        setSearchStatus(data.error || "Failed");
      }
    } catch (err) {
      setSearchStatus("Error");
    }
    setTimeout(() => setSearchStatus(""), 3000);
  };

  if (loading) return <div className="text-white">Loading...</div>;
  if (!community) return <div className="text-white">Community not found</div>;

  return (
    <div className="max-w-5xl mx-auto text-white">
      <div className="bg-gradient-to-r from-red-900/50 to-orange-900/40 p-6 md:p-8 rounded-2xl mb-8 border border-red-500/30 shadow-xl backdrop-blur-sm flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <FiShield className="w-24 h-24 text-red-500" />
        </div>
        <div className="relative z-10">
          <span className="text-red-400 font-bold uppercase tracking-widest text-xs flex items-center mb-2">
            <FiShield className="mr-2" /> Administrator Access
          </span>
          <h1 className="text-3xl font-bold mb-1">{community.name}</h1>
          <p className="text-red-200 text-sm">{community.type.toUpperCase()} • You have full control over this community.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Left Column: Settings & Subgroups */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Subgroups</h2>
            <ul className="space-y-2">
              {community.subgroups?.map((sg, i) => (
                <li key={i} className="flex justify-between bg-black/20 p-3 rounded">
                  <span>{sg.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Settings</h2>
            <div className="flex items-center space-x-2 bg-black/20 p-3 rounded mb-2 text-sm">
              <span className={community.settings?.restrictVotingToSubgroup ? "text-green-400" : "text-red-400"}>
                {community.settings?.restrictVotingToSubgroup ? "Enabled" : "Disabled"}
              </span>
              <span>- Subgroup voting only</span>
            </div>
          </div>
        </div>

        {/* Right Column: Invite & Members */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-4 text-indigo-300">Invite Members</h2>
            
            {/* Invite Link */}
            <div className="mb-6">
              <label className="block text-sm text-gray-300 mb-2">1. Share Invite Link</label>
              {community.inviteCode ? (
                <div className="flex">
                  <input type="text" readOnly value={`${typeof window !== 'undefined' ? window.location.origin : ''}/invite/${community.inviteCode}`} className="flex-1 bg-black/20 border border-white/20 rounded-l-lg p-2 text-gray-400 outline-none text-sm" />
                  <button onClick={handleCopyLink} className="bg-indigo-600 hover:bg-indigo-700 px-4 rounded-r-lg flex items-center transition">
                    {copied ? <FiCheck /> : <FiCopy />}
                  </button>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">Generate an invite link by sending an email invite below first.</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Add by Search */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">2. Find User in App</label>
                <div className="relative">
                  <div className="flex items-center bg-black/20 border border-white/20 rounded-lg p-2 mb-2">
                    <FiSearch className="text-gray-400 mr-2" />
                    <input type="text" value={searchQuery} onChange={handleSearch} placeholder="Search name or email" className="bg-transparent border-none outline-none text-sm w-full" />
                  </div>
                  {searchResults.length > 0 && (
                    <div className="absolute z-10 w-full bg-gray-800 border border-white/20 rounded-lg shadow-xl max-h-48 overflow-y-auto">
                      {searchResults.map(u => (
                        <div key={u._id} className="flex justify-between items-center p-3 border-b border-white/10 hover:bg-white/10 transition">
                          <span className="text-sm truncate pr-2">{u.name || u.email}</span>
                          <button onClick={() => handleAddMember(u._id)} className="text-indigo-400 hover:text-indigo-300"><FiUserPlus /></button>
                        </div>
                      ))}
                    </div>
                  )}
                  {searchStatus && <p className="text-xs text-indigo-400">{searchStatus}</p>}
                </div>
              </div>

              {/* Add by Email */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">3. Send Email Invite</label>
                <form onSubmit={handleSendEmail} className="flex">
                  <input type="email" required value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} placeholder="Email address" className="flex-1 bg-black/20 border border-white/20 rounded-l-lg p-2 text-sm outline-none" />
                  <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 px-3 rounded-r-lg flex items-center transition">
                    <FiMail />
                  </button>
                </form>
                {emailStatus && <p className="text-xs text-indigo-400 mt-1">{emailStatus}</p>}
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Current Members ({community.members?.length || 0})</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-64 overflow-y-auto pr-2">
              {community.members?.map((m, i) => (
                <div key={i} className="bg-black/20 p-3 rounded text-sm truncate border border-white/5">
                  {m.name || m.email}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
