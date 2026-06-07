"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  let dropdownTimeout;

  // Handlers for hover dropdown
  const handleDropdownEnter = () => {
    clearTimeout(dropdownTimeout);
    setDropdownOpen(true);
  };
  const handleDropdownLeave = () => {
    dropdownTimeout = setTimeout(() => setDropdownOpen(false), 200);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl px-6 py-3 bg-white/5 backdrop-blur-md rounded-full shadow-lg border border-white/10 flex items-center justify-between text-white transition-all duration-300"
    >
      {/* Logo */}
      <div className="text-2xl font-bold">
        <span className="text-white">Voice</span>
        <span className="text-indigo-400">Flare</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-6 text-sm font-medium">
        <Link href="/" className="hover:text-indigo-300 transition">Home</Link>
        <Link href="/about" className="hover:text-indigo-300 transition">About</Link>
        <Link href="/dashboard/communities" className="hover:text-indigo-300 transition">Communities</Link>
        <Link href="/demo" className="hover:text-indigo-300 transition">Demo</Link>
      </div>

      {/* User/Buttons */}
      <div className="flex items-center gap-1">
        {session?.user ? (
          <div
            className="relative flex items-center gap-2"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
          >
            {session.user.image && (
              <img
                src={session.user.image}
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-indigo-400 shadow-md cursor-pointer"
              />
            )}
            <span className="text-sm font-medium ml-2 hidden md:block cursor-pointer">{session?.user?.name || session?.user?.email}</span>
            <svg className="w-4 h-4 ml-1 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            {dropdownOpen && (
              <div className="absolute right-0 top-12 z-50 bg-gradient-to-br from-[#1b1735]/90 via-purple-700/40 to-[#251c4a]/90 backdrop-blur-md text-white rounded-xl shadow-xl w-52 py-2 border border-[#29244d] animate-fade-in">
                <ul className="py-1">
                  <li>
                    <Link href="/dashboard" className="block px-4 py-2 hover:bg-indigo-600/30 hover:text-indigo-300 rounded transition-all">Dashboard</Link>
                  </li>
                  <li>
                    <Link href="/dashboard/profile" className="block px-4 py-2 hover:bg-purple-600/30 hover:text-purple-300 rounded transition-all">Profile</Link>
                  </li>
                  <li>
                    <Link href="/dashboard/settings" className="block px-4 py-2 hover:bg-indigo-600/30 hover:text-indigo-300 rounded transition-all">Settings</Link>
                  </li>
                  <li>
                    <button
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="block w-full text-left px-4 py-2 hover:bg-red-600/30 hover:text-red-300 rounded transition-all"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link
              href="/login"
              className="text-sm font-medium hover:text-indigo-300 transition hidden md:block"
            >
              Log in
            </Link>
            <Link
              href="/login"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300"
            >
              Get started for free
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  );
}
