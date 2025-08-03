import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const VerifyOtpForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [timer, setTimer] = useState(0);

  // تایمر ری‌سند
  const startTimer = () => {
    setResendDisabled(true);
    setTimer(60);
    let t = 60;
    const interval = setInterval(() => {
      t -= 1;
      setTimer(t);
      if (t <= 0) {
        setResendDisabled(false);
        clearInterval(interval);
      }
    }, 1000);
  };

  // درخواست تایید OTP
  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    try {
      const res = await fetch("http://iam.localhost/api/users/verifyOTP", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (res.ok && (data.verify || data.success)) {
        setMsg("OTP verified! Now set your password.");
        setTimeout(() => navigate("/set-credentials", { state: { email } }), 1500);
      } else {
        setError(data.detail || data.message || "Verification failed.");
      }
    } catch {
      setError("Server error, please try again.");
    }
  };

  // ری‌سند OTP
  const handleResend = async () => {
    setError("");
    setMsg("");
    try {
      const res = await fetch("http://iam.localhost/api/users/resendOTP", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg("OTP resent successfully.");
        startTimer();
      } else {
        setError(data.detail || data.message || "Failed to resend OTP.");
      }
    } catch {
      setError("Server error, please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl p-8 w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center">
          <div className="rounded-full bg-[#ffeaea] p-3 mb-2">
            <svg width="32" height="32" fill="#E30E0E" viewBox="0 0 20 20"><path d="M2 4a2 2 0 012-2h12a2 2 0 012 2v1.586a1 1 0 01-.293.707l-7 7a1 1 0 01-1.414 0l-7-7A1 1 0 012 5.586V4z"/><path d="M18 8.414l-6.293 6.293a3 3 0 01-4.242 0L2 8.414V16a2 2 0 002 2h12a2 2 0 002-2V8.414z"/></svg>
          </div>
          <h2 className="font-bold text-2xl text-[#E30E0E] mb-1 tracking-tight">Verify your Email</h2>
          <p className="text-gray-500 text-center text-sm">Enter the OTP sent to your email to continue</p>
        </div>

        {msg && (
          <div className="mb-3 px-3 py-2 bg-green-50 border border-green-300 rounded-lg text-green-800 text-sm flex items-center gap-2">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#22c55e" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            {msg}
          </div>
        )}
        {error && (
          <div className="mb-3 px-3 py-2 bg-red-50 border border-red-300 rounded-lg text-red-700 text-sm flex items-center gap-2">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#e30e0e" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.054 0 1.918-.816 1.995-1.857L21 18V6a2 2 0 00-1.857-1.995L19 4H5a2 2 0 00-1.995 1.857L3 6v12a2 2 0 001.857 1.995L5 20z" /></svg>
            {error}
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E30E0E]/60 bg-gray-50 transition"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="username"
              disabled={!!location.state?.email}
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1 font-medium">OTP Code</label>
            <input
              type="text"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E30E0E]/60 bg-gray-50 transition"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              required
              autoComplete="one-time-code"
              inputMode="numeric"
              maxLength={6}
            />
          </div>
          <button
            type="submit"
            className="bg-[#E30E0E] hover:bg-[#c90d0d] text-white w-full py-2 rounded-xl font-bold text-lg shadow transition"
          >
            Verify OTP
          </button>
        </form>

        <button
          type="button"
          onClick={handleResend}
          disabled={resendDisabled}
          className={`mt-3 w-full py-2 rounded-xl font-semibold text-[#E30E0E] transition 
            ${resendDisabled ? 'opacity-60 cursor-not-allowed bg-gray-100' : 'hover:bg-[#ffeaea] bg-white'}`}
        >
          {resendDisabled ? `Resend OTP in ${timer}s` : "Resend OTP"}
        </button>
      </div>
    </div>
  );
};

export default VerifyOtpForm;
