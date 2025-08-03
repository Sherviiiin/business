import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";
import Footer from "../components/Footer";
import Header from "../components/Header";

const CommentBusiness = () => {
  const { id } = useParams(); // business_id
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  // فرم ثبت کامنت
  const [showForm, setShowForm] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formMsg, setFormMsg] = useState("");

  // گرفتن user_id از localStorage یا context
  const userId = Number(localStorage.getItem("user_id")) || null;

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/comment-core/business-page-interactions?business_id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setComments(data?.message?.business_comments || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  // ارسال کامنت جدید
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormMsg("");
    setFormLoading(true);

    const token = localStorage.getItem("token");
    const comment_by_roll = "user";
    const commenter_id = userId;
    const reply_on_roll = null;
    const reply_on_id = null;

    if (!commenter_id) {
      setFormError("Login required.");
      setFormLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/comment-core/new-comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          business_id: +id,
          comment_by_roll,
          commenter_id,
          reply_on_roll,
          reply_on_id,
          comment_text: commentText,
        }),
      });

      if (res.ok) {
        setFormMsg("Comment sent!");
        setCommentText("");
        setShowForm(false);
        // refresh comments:
        fetch(`/api/comment-core/business-page-interactions?business_id=${id}`)
          .then((res) => res.json())
          .then((data) => setComments(data?.message?.business_comments || []));
      } else {
        const data = await res.json();
        setFormError(data?.message || "Error posting comment.");
      }
    } catch {
      setFormError("Server error.");
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <>
      <Header />
      <hr className="my-4 border-gray-300 w-full" />
      <p className="text-[15px] text-gray-400 ml-10">Business {'>'} Comments</p>
      <h1 className="font-bold text-[30px] ml-10">Comments</h1>

      <div className="flex justify-center">
        <button
          onClick={() => setShowForm((f) => !f)}
          className="bg-[#E30E0E] text-white font-bold rounded-md w-[150px] h-[40px] mx-2 my-4"
        >
          {showForm ? "Cancel" : "Add Comment"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="flex flex-col items-center mb-6">
          <textarea
            className="border rounded w-[350px] h-[100px] p-2"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write your comment..."
            required
          />
          {formError && <div className="text-red-500 mt-2">{formError}</div>}
          {formMsg && <div className="text-green-600 mt-2">{formMsg}</div>}
          <button
            type="submit"
            className="bg-[#E30E0E] text-white rounded px-5 py-2 mt-2"
            disabled={formLoading}
          >
            {formLoading ? "Sending..." : "Submit"}
          </button>
        </form>
      )}

      <div className="flex flex-wrap gap-6 justify-center p-5">
        {loading ? (
          <div>Loading...</div>
        ) : comments.length > 0 ? (
          comments.map((item, idx) => (
            <ReviewCard
              key={item.comment_id || idx}
              username={item.commenter_id || "User"}
              comment={item.comment_text}
              showButton={true}
            />
          ))
        ) : (
          <div className="text-gray-500">No comments yet.</div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default CommentBusiness;
