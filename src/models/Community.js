import mongoose from "mongoose";

const SubgroupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String }
});

const CommunitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { 
    type: String, 
    enum: ["corporate", "school", "society", "panchayat", "other"],
    default: "other"
  },
  description: { type: String },
  inviteCode: { type: String, unique: true, sparse: true },
  admins: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  subgroups: [SubgroupSchema],
  settings: {
    restrictVotingToSubgroup: { type: Boolean, default: false },
    allowPublicProposals: { type: Boolean, default: false }
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Community || mongoose.model("Community", CommunitySchema);
