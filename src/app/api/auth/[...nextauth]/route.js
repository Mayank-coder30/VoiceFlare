import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "@/utils/db";
import User from "@/models/User";
import Otp from "@/models/Otp";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "OTP",
      credentials: {
        email: { label: "Email", type: "email" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials) {
        await dbConnect();
        const { email, otp } = credentials;
        if (!email || !otp) throw new Error("Missing email or otp");

        const record = await Otp.findOne({ email });
        if (!record || record.otp !== otp) {
          throw new Error("Invalid OTP");
        }
        if (record.expiresAt < new Date()) {
          throw new Error("OTP expired");
        }
        await Otp.deleteOne({ email });

        let user = await User.findOne({ email });
        if (!user) {
          user = await User.create({ email });
        }
        // Return standard NextAuth user object fields
        return { id: user._id.toString(), email: user.email, name: user.name, image: user.profilePic };
      }
    })
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      await dbConnect();
      if (account?.provider === "google") {
        const existingUser = await User.findOne({ email: profile.email });
        if (!existingUser) {
          await User.create({
            username: profile.name?.replace(/\s+/g, "").toLowerCase() || profile.email.split("@")[0],
            email: profile.email,
            googleId: profile.sub,
            profilePic: profile.picture,
            name: profile.name,
          });
        }
      }
      return true;
    },
    async session({ session }) {
      await dbConnect();
      const dbUser = await User.findOne({ email: session.user.email });
      if (dbUser) {
        session.user.id = dbUser._id.toString();
        session.user.username = dbUser.username;
        session.user.profilePic = dbUser.profilePic;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
