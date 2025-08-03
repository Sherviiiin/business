import Footer from "../components/Footer";
import Header from "../components/Header";
import ReviewCard from "../components/ReviewCard";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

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

const Reply = () => {
  const { comment_id } = useParams();
  const [parentComment, setParentComment] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const userId = getUserIdFromToken();

  useEffect(() => {
    if (!comment_id) return;
    fetch(`/api/comment-core/comment?comment_id=${comment_id}`, {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
    })
      .then(res => res.json())
      .then(data => {
        setParentComment(data?.message);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [comment_id]);

  const handlePostReply = async () => {
    setErr("");
    setMsg("");
    if (!replyText.trim()) {
      setErr("Please enter your reply.");
      return;
    }
    setPosting(true);

    try {
      const body = {
        business_id: parentComment.business_id,
        comment_by_roll: "user",
        commenter_id: userId,
        reply_on_roll: parentComment.comment_by_roll,
        reply_on_id: parentComment.comment_id,
        comment_text: replyText,
      };

      const res = await fetch("/api/comment-core/new-comment", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (res.ok && data.result) {
        setMsg("Reply posted!");
        setTimeout(() => navigate(-1), 1500);
      } else {
        setErr(data.message || "Error posting reply.");
      }
    } catch {
      setErr("Server error. Try again.");
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <hr className="my-4 border-gray-400 w-screen" />
      <main className="flex-grow px-5">
        {loading ? (
          <div className="text-gray-400 text-center mt-10">Loading...</div>
        ) : parentComment ? (
          <>
            <h1 className="font-bold text-[30px] my-5">
              Reply to <i className="text-[#E30E0E]">{parentComment.commenter_name || "username"}</i>
            </h1>
            <ReviewCard
              username={parentComment.commenter_name || "username"}
              comment={parentComment.comment_text}
              showButton={false}
            />
            <textarea
              placeholder="write your text"
              className="w-full border border-gray-400 p-2 h-[100px] rounded-xl text-left align-top mt-5"
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              disabled={posting}
            />
            {err && <div className="text-red-600 mt-2">{err}</div>}
            {msg && <div className="text-green-600 mt-2">{msg}</div>}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-white bg-[#E30E0E] font-bold rounded-md w-[150px] h-[40px] my-5"
                onClick={handlePostReply}
                disabled={posting}
              >
                {posting ? "Posting..." : "post review"}
              </button>
            </div>
          </>
        ) : (
          <div className="text-gray-400 text-center mt-10">Comment not found.</div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Reply;
