// components/CommunityCard.js
import Link from "next/link";
import { FiUsers } from "react-icons/fi";

export default function CommunityCard({ community }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{community.name}</h3>
        <div className="flex items-center text-sm text-gray-500">
          <FiUsers className="mr-1" />
          <span>{community.members} members</span>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-gray-600 text-sm mb-2">Type: {community.type}</p>
        <div className="flex items-center text-sm text-gray-500">
          <span>{community.activePolls} active polls</span>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <Link 
          href={`/dashboard/communities/${community.id}`}
          className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
        >
          View Community →
        </Link>
      </div>
    </div>
  );
}