"use client";
import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const genderOptions = [
  "male",
  "female",
  "other",
  "prefer not to say"
];

export default function ProfileForm() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef();

  useEffect(() => {
    if (session?.user?.email) {
      fetch(`/api/user?email=${encodeURIComponent(session.user.email)}`)
        .then(res => res.json())
        .then(data => {
          setUser(data);
          setLoading(false);
        });
    }
  }, [session]);

  const handleChange = e => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleProfilePic = async e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setUser({ ...user, profilePic: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    const res = await fetch("/api/user", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to update profile");
    } else {
      setSuccess("Profile updated successfully!");
      setUser(data);
      // Force session update so Navbar/Sidebar reflect changes
      if (typeof update === "function") {
        await update();
      } else {
        router.refresh && router.refresh();
      }
    }
    setSaving(false);
  };

  if (loading) return <div className="text-indigo-200">Loading profile...</div>;
  if (!user) return <div className="text-red-400">User not found.</div>;

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-5xl mx-auto">
      {/* Glassy Floating Card with Blobs */}
      <div className="relative flex flex-col md:flex-row items-center md:items-start gap-0 md:gap-12">
        {/* Left: Profile Pic with Glow and Glassmorphism */}

        <div className="relative z-20 -mt-20 md:mt-0 md:-ml-10 flex flex-col items-center">
          <div className="absolute -inset-2 blur-2xl opacity-60 bg-gradient-to-br from-[#1b1735] via-purple-700 to-[#251c4a] rounded-full" />
          <div className="relative group shadow-2xl rounded-full bg-gradient-to-br from-indigo-700/60 via-purple-700/40 to-indigo-900/60 p-2">
            <img
              src={user.profilePic || "/logo.png"}
              alt="Profile"
              className="w-44 h-44 md:w-56 md:h-56 rounded-full object-cover object-center border-4 border-white shadow-2xl bg-white"
              style={{ aspectRatio: '1/1' }}
            />
            <label className="absolute bottom-3 right-3 bg-indigo-700 text-white rounded-full p-2 cursor-pointer group-hover:scale-110 transition-transform shadow-lg border-2 border-white" title="Change profile picture">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleProfilePic}
              />
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536M9 13h6m2 2a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v6a2 2 0 002 2h2l2 2 2-2h2z" /></svg>
            </label>
          </div>
          <span className="mt-5 px-4 py-1 bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white rounded-full text-base font-semibold shadow-lg border border-white/10 backdrop-blur">Profile</span>
          {user.bio && (
            <p className="mt-4 text-indigo-100 text-center max-w-xs text-base font-medium px-2">{user.bio}</p>
          )}
        </div>

        {/* Right: Glass Card */}
        <div className="flex-1 w-full mt-10 md:mt-0">
          <div className="relative bg-gradient-to-br from-[#1b1735]/90 via-purple-900/60 to-[#251c4a]/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-[#29244d] px-8 py-10 md:py-12 md:px-12">
            {/* Name & Username */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8 md:mb-6">
              <h2 className="text-4xl font-extrabold text-white tracking-tight drop-shadow-lg">{user.name}</h2>
              <span className="text-indigo-200 text-xl font-mono drop-shadow">@{user.username}</span>
            </div>

            {/* Info Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-indigo-200 mb-1 font-semibold">Name</label>
                <input
                  type="text"
                  name="name"
                  value={user.name || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#23203a]/80 text-white p-3 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg backdrop-blur placeholder:text-indigo-200/60"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-1 font-semibold">Username <span className="text-xs text-indigo-400">(unique)</span></label>
                <input
                  type="text"
                  name="username"
                  value={user.username || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#23203a]/80 text-white p-3 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg backdrop-blur placeholder:text-indigo-200/60"
                  required
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-1 font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  value={user.email || ""}
                  disabled
                  className="w-full rounded-lg bg-[#23203a]/80 text-gray-400 p-3 border border-indigo-700 cursor-not-allowed text-lg backdrop-blur"
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-1 font-semibold">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={user.phone || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#23203a]/80 text-white p-3 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg backdrop-blur placeholder:text-indigo-200/60"
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <label className="block text-indigo-200 mb-1 font-semibold">Gender</label>
                <select
                  name="gender"
                  value={user.gender || "prefer not to say"}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#23203a]/80 text-white p-3 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg backdrop-blur"
                >
                  {genderOptions.map(opt => (
                    <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-indigo-200 mb-1 font-semibold">Location</label>
                <input
                  type="text"
                  name="location"
                  value={user.location || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#23203a]/80 text-white p-3 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg backdrop-blur placeholder:text-indigo-200/60"
                  placeholder="Enter location"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-indigo-200 mb-1 font-semibold">Bio</label>
                <textarea
                  name="bio"
                  value={user.bio || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#23203a]/80 text-white p-3 border border-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg backdrop-blur placeholder:text-indigo-200/60"
                  rows={3}
                  placeholder="Tell us something about yourself"
                />
              </div>
            </div>

            {/* Save Button & Status */}
            <div className="flex gap-4 mt-8 items-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition-all text-lg disabled:opacity-60"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
              {error && <span className="text-red-400 font-medium text-lg">{error}</span>}
              {success && <span className="text-green-400 font-medium text-lg">{success}</span>}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

