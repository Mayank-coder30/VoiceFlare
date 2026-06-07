"use client";
import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [showResend, setShowResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (status === "authenticated") router.replace("/dashboard");
  }, [status, router]);

  // Countdown for resend OTP
  useEffect(() => {
    if (!otpSent || otpTimer <= 0) return;
    const t = setInterval(() => {
      setOtpTimer((s) => {
        if (s <= 1) {
          clearInterval(t);
          setShowResend(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [otpSent, otpTimer]);


  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (otpSent) {
        // Verify OTP with NextAuth Credentials Provider
        const res = await signIn("credentials", {
          email,
          otp,
          redirect: false,
        });
        
        if (res?.ok && !res?.error) {
          router.replace("/dashboard");
        } else {
          setError(res?.error || "Invalid OTP");
        }
      } else {
        // Request OTP from backend
        const resp = await fetch("/api/auth/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = await resp.json().catch(() => null);
        if (data?.success) {
          setOtpSent(true);
          setOtpTimer(120);
          setShowResend(false);
        } else {
          setError(data?.error || "Failed to send OTP");
        }
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) return;
    setError("");
    setLoading(true);
    try {
      const resp = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await resp.json().catch(() => null);
      if (data?.success) {
        setOtpTimer(120);
        setShowResend(false);
      } else {
        setError(data?.error || "Failed to resend OTP");
      }
    } catch {
      setError("Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }
  if (status === "authenticated") return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-xl p-8 w-full max-w-md border border-white/20 text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
            disabled={otpSent}
          />

          {otpSent && (
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          )}

          {error && <div className="text-red-400 text-sm">{error}</div>}

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 font-semibold hover:shadow-lg hover:shadow-indigo-500/20 transition disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Please wait…" : otpSent ? "Verify OTP" : "Send OTP"}
          </button>
        </form>

        {otpSent && (
          <div className="flex items-center justify-between mt-4 text-sm text-white/80">
            {showResend ? (
              <button
                onClick={handleResend}
                className="text-indigo-300 hover:underline disabled:opacity-60"
                disabled={loading}
              >
                Resend OTP
              </button>
            ) : (
              <span>Resend OTP in {otpTimer}s</span>
            )}
          </div>
        )}

        <div className="mt-6">
          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="w-full py-3 rounded-lg bg-white text-gray-900 font-semibold flex items-center justify-center gap-2 transition hover:bg-gray-100"
          >
            <svg className="w-5 h-5" viewBox="0 0 48 48" aria-hidden="true">
              <g>
                <path fill="#4285F4" d="M24 9.5c3.54 0 6.7 1.22 9.19 3.23l6.85-6.85C36.68 2.54 30.77 0 24 0 14.82 0 6.73 5.8 2.69 14.09l7.98 6.2C12.13 13.13 17.57 9.5 24 9.5z"/>
                <path fill="#34A853" d="M46.1 24.55c0-1.64-.15-3.22-.42-4.74H24v9.01h12.42c-.54 2.9-2.18 5.36-4.65 7.01l7.19 5.59C43.93 37.13 46.1 31.3 46.1 24.55z"/>
                <path fill="#FBBC05" d="M10.67 28.29c-1.13-3.29-1.13-6.85 0-10.14l-7.98-6.2C.99 16.09 0 19.92 0 24c0 4.08.99 7.91 2.69 12.05l7.98-6.2z"/>
                <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.15 15.9-5.85l-7.19-5.59c-2.01 1.35-4.59 2.15-8.71 2.15-6.43 0-11.87-3.63-13.33-8.79l-7.98 6.2C6.73 42.2 14.82 48 24 48z"/>
              </g>
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
}
