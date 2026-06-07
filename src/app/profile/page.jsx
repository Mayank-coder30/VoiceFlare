"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function ProfileForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get("email") || "";
  const [form, setForm] = useState({
    email: emailFromQuery,
    name: "",
    username: "",
    phone: "",
    gender: "",
    bio: "",
    location: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const res = await fetch("/api/user", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to update profile");
    } else {
      setSuccess("Profile updated!");
      setTimeout(() => router.replace("/dashboard"), 1000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg rounded-xl shadow-xl p-8 w-full max-w-md border border-white/20 text-white space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Complete Your Profile</h2>
      <input name="email" value={form.email} readOnly className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30" />
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30" required />
      <input name="username" value={form.username} onChange={handleChange} placeholder="Username" className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30" required />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30" />
      <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30" />
      <select name="gender" value={form.gender} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30">
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
        <option value="prefer not to say">Prefer not to say</option>
      </select>
      <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Bio" className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30" />
      {error && <div className="text-red-400 text-sm">{error}</div>}
      {success && <div className="text-green-400 text-sm">{success}</div>}
      <button type="submit" className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition">Save</button>
    </form>
  );
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <Suspense fallback={<div className="text-white">Loading profile form...</div>}>
        <ProfileForm />
      </Suspense>
    </div>
  );
}
