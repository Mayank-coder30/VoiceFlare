import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  username: { type: String, required: false, unique: true },
  email: { type: String, required: true, unique: true },
  googleId: { type: String, required: false, unique: true },
  profilePic: { type: String },
  name: { type: String },
  phone: { type: String, required: false },
  gender: { type: String, enum: ["male", "female", "other", "prefer not to say"], default: "prefer not to say", required: false },
  bio: { type: String, required: false },
  location: { type: String, required: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
