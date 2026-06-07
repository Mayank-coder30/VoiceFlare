"use client";
import { useState } from "react";
import { FiBell, FiShield, FiMoon, FiTrash2 } from "react-icons/fi";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [emails, setEmails] = useState(true);

  return (
    <div className="max-w-4xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-8">Account Settings</h1>

      <div className="space-y-6">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
          <h2 className="text-xl font-semibold mb-6 flex items-center"><FiBell className="mr-2" /> Notification Preferences</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Push Notifications</p>
                <p className="text-sm text-gray-400">Receive alerts when proposals are created.</p>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)} 
                className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${notifications ? 'bg-indigo-600' : 'bg-gray-600'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <div>
                <p className="font-medium text-white">Email Digest</p>
                <p className="text-sm text-gray-400">Receive a weekly digest of community activity.</p>
              </div>
              <button 
                onClick={() => setEmails(!emails)} 
                className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${emails ? 'bg-indigo-600' : 'bg-gray-600'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${emails ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
          <h2 className="text-xl font-semibold mb-6 flex items-center"><FiShield className="mr-2" /> Security & Privacy</h2>
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-medium transition mb-4">
            Change Password
          </button>
          <p className="text-sm text-gray-400">Two-factor authentication is currently disabled for this account.</p>
        </div>

        <div className="bg-red-500/10 backdrop-blur-md p-6 rounded-xl border border-red-500/30">
          <h2 className="text-xl font-semibold text-red-400 mb-2 flex items-center"><FiTrash2 className="mr-2" /> Danger Zone</h2>
          <p className="text-sm text-gray-400 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
          <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
