import accountBlack from "../icons/accountBlack.png"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");

    if (!termsAccepted) {
      setError("You must accept the terms and conditions.");
      return;
    }

    try {
      const response = await fetch("http://iam.localhost/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),  // فقط ایمیل
      });
      const data = await response.json();
      if (response.ok) {
        setMsg("Registration successful! Please check your email for OTP.");
        setTimeout(() => navigate("/verify-otp", { state: { email } }), 2000);
      } else {
        setError(data.detail || "Registration failed.");
      }
    } catch {
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen ">
      <div className="flex flex-col items-center bg-white shadow-lg rounded-lg p-8">
        <img src={accountBlack} alt="profile" className="h-10 w-10" />
        <h1 className="font-bold text-2xl text-[#E30E0E]">Create a new account</h1>
        <p className="text-sm">Enter your details to register</p>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        {msg && <div className="text-green-700 mb-2">{msg}</div>}
        <form onSubmit={handleRegister} className="flex flex-col p-4 w-full">
          <label htmlFor="email" className="font-bold my-2 text-[#E30E0E]">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className="form-input w-full py-2 border rounded-lg text-gray-400 focus:ring-[#c89933] p-2 h-8"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label htmlFor="terms" className="py-2 flex items-center">
            <input
              type="checkbox"
              id="terms"
              name="termsAccepted"
              className="mr-1"
              checked={termsAccepted}
              onChange={e => setTermsAccepted(e.target.checked)}
            />
            <span className="text-[12px]">
              Please accept our{" "}
              <Link className="text-[#E30E0E] text-[12px]" to="#">
                Terms and Conditions
              </Link>
            </span>
          </label>

          <button
            type="submit"
            className="bg-[#E30E0E] h-[30px] w-full rounded-md text-[15px] font-bold mt-4 text-white"
          >
            Register
          </button>

          <Link
            to="/login"
            className="text-[#E30E0E] text-xs pt-2 flex justify-center"
          >
            Already have an account?
          </Link>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
