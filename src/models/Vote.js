import mongoose from "mongoose";

const VoteSchema = new mongoose.Schema({
  proposalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Proposal', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  voteType: { 
    type: String, 
    enum: ["Yes", "No", "Abstain"], 
    required: true 
  },
  weight: { type: Number, default: 1 }, // For weighted voting if enabled
  createdAt: { type: Date, default: Date.now },
});

// Ensure a user can only vote once per proposal
VoteSchema.index({ proposalId: 1, userId: 1 }, { unique: true });

export default mongoose.models.Vote || mongoose.model("Vote", VoteSchema);
