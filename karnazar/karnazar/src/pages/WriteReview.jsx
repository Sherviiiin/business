import Footer from "../components/Footer";
import Header from "../components/Header";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Utility: get user_id from JWT
function getUserIdFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.user_id || payload.sub || null;
  } catch {
    return null;
  }
}
function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const WriteReview = () => {
  const query = useQuery();
  const business_id = query.get("business_id"); // مقدار درست آی‌دی
  const [businessName, setBusinessName] = useState("");
  const [text, setText] = useState("");
  const [photo, setPhoto] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageId, setImageId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  // Fetch business name by business_id
  useEffect(() => {
    if (!business_id) return;
    fetch(`/api/business-core/business?business_id=${business_id}`)
      .then(res => res.json())
      .then(data => setBusinessName(data?.message?.business_name || "Business name"))
      .catch(() => setBusinessName("Business name"));
  }, [business_id]);

  // Handle file select and upload
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    setImagePreview(file ? URL.createObjectURL(file) : null);
    setImageId(null);

    if (file) {
      setUploading(true);
      const formData = new FormData();
      formData.append("photo", file);
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("/api/comment-core/upload-photo", {
          method: "POST",
          headers: { Authorization: token ? "Bearer " + token : undefined },
          body: formData,
        });
        const data = await res.json();
        if (res.ok && data?.result && data?.image_id) {
          setImageId(data.image_id);
          setMsg("Photo uploaded!");
        } else {
          setErr(data?.message || "Failed to upload photo.");
          setImagePreview(null);
        }
      } catch {
        setErr("Server error during photo upload.");
        setImagePreview(null);
      }
      setUploading(false);
    }
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    if (!text.trim()) {
      setErr("Please write your review.");
      return;
    }
    setLoading(true);

    // Get user_id from JWT token
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken();

    if (!userId || !token) {
      setErr("Please log in to submit a review.");
      setLoading(false);
      return;
    }

const body = {
  business_id: parseInt(business_id),
  comment_by_roll: "user",
  commenter_id: userId,
  // eslint-disable-next-line no-undef
  reply_on_roll: isReply ? targetRole : "user",
  // eslint-disable-next-line no-undef
  reply_on_id: isReply ? targetId : null,
  comment_text: text,
  image_id: imageId ? imageId : undefined,
};




    try {
      const res = await fetch("/api/comment-core/new-comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token,
        },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setMsg("Review submitted successfully!");
        setTimeout(() => navigate(`/work/${business_id}`), 1200);
      } else {
        const data = await res.json();
        setErr(data?.message || "Error submitting review.");
      }
    } catch {
      setErr("Server error! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <hr className="my-4 border-gray-400 w-screen" />
        <h1 className="font-bold text-[30px] mx-10 my-5">{businessName}</h1>
        <form onSubmit={handleSubmit}>
          <div className="px-10">
            <textarea
              placeholder="Write your review"
              className="w-full border border-gray-400 p-2 h-[100px] rounded-xl text-left align-top"
              value={text}
              onChange={e => setText(e.target.value)}
              disabled={loading}
            />
          </div>
          {/* Photo upload */}
          <div className="px-10 my-4">
            <label>Photo (optional): </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={uploading}
            />
            {imagePreview && (
              <img src={imagePreview} alt="preview" className="w-32 h-32 object-cover rounded mt-2" />
            )}
            {uploading && <div className="text-gray-500">Uploading photo...</div>}
          </div>
          {err && <div className="text-red-500 mx-10 my-2">{err}</div>}
          {msg && <div className="text-green-600 mx-10 my-2">{msg}</div>}
          <button
            type="submit"
            className="text-white bg-[#E30E0E] font-bold rounded-md w-[150px] h-[40px] mx-10 my-5"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Post review"}
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default WriteReview;
