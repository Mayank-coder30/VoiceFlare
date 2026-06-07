import mongoose from "mongoose";

const ProposalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  problemStatement: { type: String },
  expectedBenefits: { type: String },
  communityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Community', required: true },
  subgroup: { type: String }, // Name of the subgroup it targets (optional)
  creatorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  priorityLevel: { 
    type: String, 
    enum: ["Low", "Medium", "High", "Critical"], 
    default: "Medium" 
  },
  estimatedCost: { type: String },
  estimatedImpact: { type: String },
  stage: { 
    type: String, 
    enum: ["Draft", "Submitted", "Discussion", "Voting", "Review", "Approved", "Rejected", "Implemented"], 
    default: "Submitted" 
  },
  endDate: { type: Date }, // End date for voting
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Proposal || mongoose.model("Proposal", ProposalSchema);
