import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const SetCredentialsForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [name, setName] = useState(""); // (اختیاری)
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

const handleSetCredentials = async (e) => {
  e.preventDefault();
  setError("");
  setMsg("");
  if (password.length < 6) {
    setError("Password must be at least 6 characters.");
    return;
  }
  if (password !== rePassword) {
    setError("Passwords do not match.");
    return;
  }
  try {
    const res = await fetch("http://iam.localhost/api/users/setCredentials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, password }),
    });
    const data = await res.json();
    if (res.ok) {
      setMsg("Credentials set! Logging you in...");
      // اتوماتیک لاگین
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);
      const loginRes = await fetch("http://iam.localhost/api/users/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
        credentials: "include"
      });
      const loginData = await loginRes.json();
      if (loginRes.ok && loginData.access_token) {
        localStorage.setItem("token", loginData.access_token);
        setMsg("Login successful! Redirecting...");
        setTimeout(() => {
          navigate("/"); // یا "/aboutme"
          window.location.reload(); // برای اپدیت هدر
        }, 800);
      } else {
        setError("Credentials set but login failed. Please login manually.");
        setTimeout(() => navigate("/login"), 2000);
      }
    } else {
      setError(data.detail || "Failed to set credentials.");
    }
  } catch {
    setError("Server error, please try again.");
  }
};


  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white p-6 rounded shadow-lg w-[350px]">
        <h2 className="font-bold text-lg mb-4 text-[#E30E0E]">Set your account password</h2>
        {msg && <div className="text-green-700 mb-2">{msg}</div>}
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <form onSubmit={handleSetCredentials}>
          <label className="block mb-2">Email</label>
          <input
            type="email"
            className="w-full border rounded px-2 py-1 mb-4"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <label className="block mb-2">Name</label>
          <input
            type="text"
            className="w-full border rounded px-2 py-1 mb-4"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your name (optional)"
          />
          <label className="block mb-2">Password</label>
          <input
            type="password"
            className="w-full border rounded px-2 py-1 mb-4"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <label className="block mb-2">Re-enter Password</label>
          <input
            type="password"
            className="w-full border rounded px-2 py-1 mb-4"
            value={rePassword}
            onChange={e => setRePassword(e.target.value)}
            required
          />
          <button type="submit" className="bg-[#E30E0E] text-white w-full py-2 rounded font-bold">
            Set Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default SetCredentialsForm;
