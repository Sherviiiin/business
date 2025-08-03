import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import Burgers from "./pages/Burgers";
import Work from "./pages/Work";
import WriteReview from "./pages/WriteReview";
import AddPhoto from "./pages/AddPhoto";
import AboutMe from "./pages/AboutMe";
import Saved from "./pages/Saved";
import Comments from "./pages/Comments";
import AddBusiness from "./pages/AddBusiness";
import AboutBusiness from "./pages/AboutBusiness";
import CommentBusiness from "./pages/CommentBusiness";
import SelectBusinessForReview from "./pages/SelectBusinessForReview";
import Reply from "./pages/Reply";
import Users from "./pages/Users";
import BusinessesManager from "./pages/BusinessesManager";
import Requests from "./pages/Requests";
import VerifyOtpForm from "./components/VerifyOtpForm";
import SetCredentialsForm from "./components/SetCredentialsForm";

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* صفحات عمومی */}
        <Route path="/" element={<Home />} />
        <Route path="/burgers" element={<Burgers />} />
        <Route path="/work" element={<Work />} />
        <Route path="/aboutbusiness" element={<AboutBusiness />} />
        <Route path="/commentbusiness" element={<CommentBusiness />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<RegisterForm />} />
        <Route path="/verify-otp" element={<VerifyOtpForm />} />
        <Route path="/set-credentials" element={<SetCredentialsForm />} />
        <Route path="/addbusiness" element={<AddBusiness />} />

        {/* صفحات محافظت‌شده */}
        <Route path="/aboutme" element={<ProtectedRoute><AboutMe /></ProtectedRoute>} />
        <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
        <Route path="/comments" element={<ProtectedRoute><Comments /></ProtectedRoute>} />
        <Route path="/writereview" element={<ProtectedRoute><WriteReview /></ProtectedRoute>} />
        <Route path="/addphoto" element={<ProtectedRoute><AddPhoto /></ProtectedRoute>} />
        <Route path="/reply" element={<ProtectedRoute><Reply /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
        <Route path="/businessesmanager" element={<ProtectedRoute><BusinessesManager /></ProtectedRoute>} />
        <Route path="/requests" element={<ProtectedRoute><Requests /></ProtectedRoute>} />
        <Route path="/select-business-for-review" element={<ProtectedRoute><SelectBusinessForReview /></ProtectedRoute>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
