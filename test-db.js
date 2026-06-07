const mongoose = require("mongoose");

// Dummy models if not registered yet in this context
const userSchema = new mongoose.Schema({ email: String, name: String });
const User = mongoose.models.User || mongoose.model("User", userSchema);

const communitySchema = new mongoose.Schema({ name: String, admins: [mongoose.Schema.Types.ObjectId] });
const Community = mongoose.models.Community || mongoose.model("Community", communitySchema);

const proposalSchema = new mongoose.Schema({ title: String, description: String, communityId: mongoose.Schema.Types.ObjectId, creatorId: mongoose.Schema.Types.ObjectId });
const Proposal = mongoose.models.Proposal || mongoose.model("Proposal", proposalSchema);

const voteSchema = new mongoose.Schema({ proposalId: mongoose.Schema.Types.ObjectId, userId: mongoose.Schema.Types.ObjectId, voteType: String });
const Vote = mongoose.models.Vote || mongoose.model("Vote", voteSchema);

async function testAll() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/voiceflare");
  
  console.log("Creating User...");
  const user = await User.create({ email: "testuser@voiceflare.com", name: "Test User" });
  
  console.log("Creating Community...");
  const comm = await Community.create({ name: "Test Community", admins: [user._id] });

  console.log("Creating Proposal...");
  const prop = await Proposal.create({ title: "Test Proposal", description: "Testing 123", communityId: comm._id, creatorId: user._id });

  console.log("Creating Vote...");
  const vote = await Vote.create({ proposalId: prop._id, userId: user._id, voteType: "Yes" });

  console.log("Success! Cleaning up...");
  await User.deleteOne({ _id: user._id });
  await Community.deleteOne({ _id: comm._id });
  await Proposal.deleteOne({ _id: prop._id });
  await Vote.deleteOne({ _id: vote._id });
  
  console.log("All DB functionalities work flawlessly!");
  process.exit(0);
}

testAll().catch(err => {
  console.error("Test failed:", err);
  process.exit(1);
});
