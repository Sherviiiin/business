import accountBlack from "../icons/accountBlack.png";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// اگر AuthContext داری، این خط را فعال کن و توکن را global ست کن
// import { useAuth } from "../context/AuthContext";

const LoginForm = () => {
  const [email, setEmail] = useState("");  // همان username
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // اگر از context استفاده می‌کنی، این خط را فعال کن
  // const { login } = useAuth();

  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  const formData = new URLSearchParams();
  formData.append("username", email);
  formData.append("password", password);

  try {
    const response = await fetch("http://iam.localhost/api/users/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData,
      credentials: "include"
    });

    if (!response.ok) {
      let msg = "Login failed";
      try {
        const data = await response.json();
        msg = data.detail || msg;
      } catch { /* empty */ }
      setError(msg);
      setLoading(false);
      return;
    }

    const data = await response.json();
    localStorage.setItem("token", data.access_token);

    // راه مطمئن برای رفرش هدر
    navigate("/");
    window.location.reload();

  } catch (err) {
    setError("Connection error");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col items-center bg-white shadow-lg rounded-lg p-8">
        <img src={accountBlack} alt="profile" className="h-10 w-10" />
        <h1 className="font-bold text-2xl text-[#E30E0E]">Login to your account</h1>
        <p className="text-sm">Enter your details to login</p>
        {error && <div className="text-red-600 mb-2">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col p-4 w-full">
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

          <label htmlFor="password" className="font-bold my-2 text-[#E30E0E]">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="......"
            className="form-input w-full py-2 border rounded-lg text-gray-400 focus:ring-[#c89933] p-2 h-8 text-lg"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-[#E30E0E] text-white py-2 mt-4 rounded-lg"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <Link to="/" className="text-xs pt-3 mb-0 text-[#E30E0E]">
            Forgot your password?
          </Link>
          <Link
            to="/signup"
            className="text-[#E30E0E] text-xs pt-2 flex justify-center"
          >
            Don’t have an account yet?
          </Link>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
