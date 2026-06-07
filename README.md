# VoiceFlare

VoiceFlare is a transparent, AI-powered Community Governance and Voting System designed to solve the hidden problem of unheard voices in organizations. Whether it's a corporate company, a school, a local panchayat, or a social club, VoiceFlare provides a structured platform to collect, evaluate, discuss, and implement valuable ideas from community members.

## 🚀 Key Features

- **Multi-Tenant Communities:** Create and customize distinct communities (corporate, civic, educational, etc.).
- **Robust Proposal System:** Any authorized member can draft proposals detailing problem statements, expected benefits, and estimated costs.
- **Secure Voting Mechanics:** Members can cast their votes (Yes, No, Abstain) on active proposals, with dynamic real-time UI updates.
- **Subgroup Restrictions:** Admins can enforce voting rules, restricting certain polls to specific subgroups (e.g., "Frontend Developers" or "Ward 1 Residents").
- **Advanced Member Management:** Invite new members via:
  - 1-Click Copyable Share Links
  - In-App User Search
  - Direct Email Invitations powered by Nodemailer
- **Interactive Discussions:** Built-in commenting system on every proposal to foster healthy debate before voting concludes.
- **Comprehensive Admin Panel:** A dedicated interface for community leaders to manage members, tweak settings, and monitor analytics.

## 🛠️ Technology Stack

- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS, React Icons
- **Backend:** Next.js API Routes (Serverless)
- **Database:** MongoDB (using Mongoose ODM)
- **Authentication:** NextAuth.js (supporting Google OAuth & Custom Email OTP credentials)
- **Email Delivery:** Nodemailer

## 💻 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB connection string (Local or MongoDB Atlas)
- Google OAuth credentials (for login)
- SMTP email credentials (for Nodemailer invites)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mayank-coder30/VoiceFlare.git
   cd VoiceFlare
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` file in the root directory and add your credentials:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   EMAIL_USER=your_smtp_email
   EMAIL_PASS=your_smtp_password
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

5. **Open the App**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 🤝 Contributing

Contributions are welcome! If you have suggestions for how VoiceFlare could be improved, please open an issue or submit a pull request.
