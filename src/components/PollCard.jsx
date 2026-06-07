import Link from "next/link";
import { FiCalendar } from "react-icons/fi";

export default function PollCard({ poll }) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 hover:bg-white/15 transition flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-white line-clamp-1">{poll.title}</h3>
        {poll.endDate && (
          <div className="flex items-center text-xs text-gray-400 ml-4 shrink-0">
            <FiCalendar className="mr-1" />
            <span>Ends {new Date(poll.endDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>
      <div className="mb-6 flex-grow">
        <p className="text-indigo-300 text-sm mb-2 font-medium">{poll.communityId?.name || "Community"}</p>
        <p className="text-gray-400 text-sm line-clamp-2">{poll.description}</p>
      </div>
      <div className="flex justify-end items-center mt-auto border-t border-white/10 pt-4">
        <Link 
          href={`/dashboard/proposals/${poll._id}`}
          className="w-full text-center py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition font-medium"
        >
          View & Vote
        </Link>
      </div>
    </div>
  );
}