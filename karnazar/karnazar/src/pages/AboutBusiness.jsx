import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AboutMeCard from "../components/AboutMECard";
import Header from "../components/Header";
import save from "../icons/save.png";
import comment from "../icons/comment.png";
import Footer from "../components/Footer";
import MoreAboutBusiness from "../components/MoreAboutBusiness";
import axios from "axios";
import BusinessInfoCard from "../components/BusinessInfoCard";


const AboutBusiness = () => {
  const locationObj = useLocation();
  const queryParams = new URLSearchParams(locationObj.search);
  const business_id = queryParams.get("business_id");

  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [rate, setRate] = useState(5);
  const [commentLoading, setCommentLoading] = useState(false);
  const [commentError, setCommentError] = useState("");
  const [commentMsg, setCommentMsg] = useState("");
  const [userInfo, setUserInfo] = useState(null);
  const [rates, setRates] = useState([]);


  const [avgRate, setAvgRate] = useState("-");
  const [countComments, setCountComments] = useState(0);
  const [countViews, setCountViews] = useState(0);

  // Reply state
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replyImage, setReplyImage] = useState(null);
  const [replyImageId, setReplyImageId] = useState(null);

  // Comment image state
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageMongoId, setImageMongoId] = useState(null);

  function getUserInfo() {
    try {
      const token = localStorage.getItem("token");
      if (!token) return { id: null, name: "User" };
      const payload = JSON.parse(atob(token.split(".")[1]));
      return {
        id: payload.sub,
        name: payload.name || payload.email || "User",
      };
    } catch {
      return { id: null, name: "User" };
    }
  }
const ShowCommentImage = ({ media_id }) => {
  const [imgUrl, setImgUrl] = useState(null);

  useEffect(() => {
    if (!media_id) return;
    const token = localStorage.getItem("token");
    axios
      .post("/api/media/GetMedia", { mongo_id: media_id }, {
        headers: { Authorization: "Bearer " + token },
        responseType: "blob", // این مهم است
      })
      .then(res => {
        const url = URL.createObjectURL(res.data);
        setImgUrl(url);
      })
      .catch(() => setImgUrl(null));
  }, [media_id]);

   if (!imgUrl) return null;
  return (
    <img
      src={imgUrl}
      alt="comment"
      style={{ maxWidth: 200, borderRadius: 8, marginTop: 8 }}
    />
  );
};

  useEffect(() => {
    if (!business_id) return;
    setLoading(true);

    axios
      .get(`/api/business-core/business?business_id=${business_id}`)
      .then((res) => setBusiness(res.data?.message || null))
      .catch(() => setBusiness(null))
      .finally(() => setLoading(false));

    fetchActivities();
    // eslint-disable-next-line
  }, [business_id]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .get("/api/users/Me", {
          headers: { Authorization: "Bearer " + token },
        })
        .then((res) => setUserInfo(res.data))
        .catch(() => setUserInfo(null));
    }
  }, []);

  // Fetch comments/rates/views
  const fetchActivities = () => {
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: "Bearer " + token } : {};

    axios
      .get(
        `/api/comment-core/business-page-interactions?business_id=${business_id}`,
        { headers }
      )
      .then((res) => {
        if (res.data?.result) {
          setComments(res.data.message.business_comments || []);
          setRates(res.data.message.business_rates || []);
          const rates = res.data.message.business_rates || [];
          setAvgRate(
            rates.length > 0
              ? (
                  rates.reduce((sum, r) => sum + (r.rate || 0), 0) /
                  rates.length
                ).toFixed(1)
              : "-"
          );
          setCountComments((res.data.message.business_comments || []).length);
          setCountViews(res.data.message.business_views?.length || 0);
        } else {
          setComments([]);
          setAvgRate("-");
          setCountComments(0);
          setCountViews(0);
          setRates([]); 
        }
      })
      .catch(() => {
        setComments([]);
        setAvgRate("-");
        setCountComments(0);
        setCountViews(0);
      });
  };

  // Save business
  const handleSave = () => {
    setSaving(true);
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: "Bearer " + token } : {};
    const { id } = getUserInfo();

    axios
      .post(
        "/api/comment-core/new-save",
        {
          business_id: Number(business_id),
          user_id: id,
        },
        { headers }
      )
      .then((res) => setSaveMsg(res.data.message))
      .catch(() => setSaveMsg("Error saving!"))
      .finally(() => setSaving(false));
  };

  // Upload comment image
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);

    if (file) {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await axios.post("/api/media/UploadMedia", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + token,
          },
        });
        setImageMongoId(res.data.mongo_id);
        console.log("Uploaded image mongo_id:", res.data.mongo_id);
      } catch {
        alert("Error uploading image");
        setImageMongoId(null);
      }
    }
  };

  // Upload reply image
  const handleReplyImageChange = async (e) => {
    const file = e.target.files[0];
    setReplyImage(file);

    if (file) {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await axios.post("/api/media/UploadMedia", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + token,
          },
        });
        setReplyImageId(res.data.mongo_id);
      } catch {
        alert("Error uploading image");
        setReplyImageId(null);
      }
    }
  };

  // Submit comment (with media)
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    setCommentError("");
    setCommentMsg("");
    setCommentLoading(true);

    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: "Bearer " + token } : {};

    if (!userInfo) {
      setCommentError("User info not loaded!");
      setCommentLoading(false);
      return;
    }

    try {
      // ثبت ویو
      await axios.post(
        "/api/comment-core/new-view",
        {
          business_id: Number(business_id),
          user_id: userInfo.id,
        },
        { headers }
      );

      // ثبت کامنت
      await axios.post(
        "/api/comment-core/new-comment",
        {
          business_id: Number(business_id),
          comment_text: commentText,
          comment_by_roll: "user",
          commenter_id: userInfo.id,
          commenter_name: userInfo.name || userInfo.email || "User",
          media_id: imageMongoId,
        },
        { headers }
      );

      // ثبت امتیاز
      await axios.post(
        "/api/comment-core/new-rate",
        {
          business_id: Number(business_id),
          user_id: userInfo.id,
          rate: Number(rate),
        },
        { headers }
      );

      setCommentMsg("Comment, view, and rate submitted successfully!");
      setCommentText("");
      setImageMongoId(null);
      setSelectedImage(null);
      setRate(5);
      fetchActivities();
    } catch (err) {
      setCommentError("Error submitting data! Please try again.");
    }
    setCommentLoading(false);
  };

  // Submit reply (with media)
  const handleReplySubmit = async (e, comment_id) => {
    e.preventDefault();
    setCommentError("");
    setCommentMsg("");
    setCommentLoading(true);

    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: "Bearer " + token } : {};

    if (!userInfo) {
      setCommentError("User info not loaded!");
      setCommentLoading(false);
      return;
    }

    try {
      await axios.post(
        "/api/comment-core/new-comment",
        {
          business_id: Number(business_id),
          comment_text: replyText,
          comment_by_roll: "user",
          commenter_id: userInfo.id,
          commenter_name: userInfo.name || userInfo.email || "User",
          reply_on_id: comment_id,
          media_id: replyImageId,
        },
        { headers }
      );
      setCommentMsg("Reply submitted successfully!");
      setReplyTo(null);
      setReplyText("");
      setReplyImage(null);
      setReplyImageId(null);
      fetchActivities();
    } catch (err) {
      setCommentError("Error submitting reply! Please try again.");
    }
    setCommentLoading(false);
  };

  // نمایش عکس کامنت و ریپلای (اگر media_id موجود بود)
  const getImageUrl = (media_id) =>
    media_id
      ? `/api/media/GetMedia?mongo_id=${media_id}`
      : null;

  if (loading) return <div>Loading...</div>;
  if (!business) return <div>Business not found.</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <hr className="my-4 border-gray-400 w-full" />
      <main className="flex-grow min-h-[calc(100vh-100px)]">
        <div className="flex flex-col md:flex-row items-center justify-center gap-x-20 ">
          {/* Left: Main Card and Actions */}
          <div className="flex flex-col items-center gap-4">
            <AboutMeCard name={business.business_name} image_id={business.image_id} />

            {/* Stats */}
            <div className="flex gap-4 mt-2">
              <span>⭐ {avgRate}</span>
              <span>💬 {countComments}</span>
              <span>👁 {countViews}</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col items-center mt-3 gap-2">
              <button
                type="button"
                className="flex items-center gap-1 w-80 rounded-md border border-gray-300"
                onClick={() => {
                  document
                    .getElementById("comment-form")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <img src={comment} alt="comment" className="h-[36px]" />
                Write a Comment
              </button>
              <button
                type="button"
                className="flex items-center gap-1 w-80 rounded-md border border-gray-300"
                disabled={saving}
                onClick={handleSave}
              >
                <img src={save} alt="save" className="h-[36px]" />
                {saving ? "Saving..." : "Save"}
              </button>
              {saveMsg && (
                <span className="text-xs text-green-600">{saveMsg}</span>
              )}
            </div>
          </div>

          {/* Right: More Details */}
<BusinessInfoCard
  address={business.business_address}
  description={business.business_descriptions}
  city={business.business_city}
  owner={business.business_owner}
  phone={business.business_phone_contact}
  instagram={business.business_instagram}
  x={business.business_x}
  categories={
    business.business_categories && business.business_categories.length > 0
      ? business.business_categories.join(", ")
      : ""
  }
/>

        </div>

        {/* Comment Form */}
        <div id="comment-form" className="mt-12 flex flex-col items-center">
          <form
            onSubmit={handleCommentSubmit}
            className="w-full max-w-lg flex flex-col gap-3 border rounded-lg p-4 shadow-md"
          >
            <label className="font-bold text-lg">Add a New Comment</label>
            <textarea
              required
              minLength={3}
              maxLength={300}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="border rounded-lg p-2 min-h-[80px]"
              placeholder="Write your comment here..."
            />
          <div className="flex items-center gap-2">
  <label htmlFor="upload-comment-image" className="flex items-center cursor-pointer">
    <svg width="26" height="26" fill="currentColor" className="text-gray-500 mr-2">
      <path d="M17.1 10.9l-3.2 4.1-2-2.5-4.2 5.5h14l-4.6-6.6zM6.5 20a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM21 7v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2.5l.7-1.1A2 2 0 0110 3h4a2 2 0 011.8 1.1l.7 1.1H19a2 2 0 012 2zm-2-2h-1.4l-.7-1.1A4 4 0 0010 1a4 4 0 00-3.9 2.9L5.4 5H5a4 4 0 00-4 4v10a4 4 0 004 4h14a4 4 0 004-4V9a4 4 0 00-4-4z"/>
    </svg>
    <span className="text-blue-600 hover:underline">Attach image</span>
    <input
      id="upload-comment-image"
      type="file"
      accept="image/*"
      onChange={handleImageChange}
      className="hidden"
    />
  </label>
  {selectedImage && (
    <img
      src={URL.createObjectURL(selectedImage)}
      alt="preview"
      style={{ maxWidth: 90, marginLeft: 8, borderRadius: 4 }}
    />
  )}
</div>

            <div className="flex items-center gap-3">
              <label className="font-medium">Rate:</label>
              <input
                type="number"
                min={1}
                max={5}
                value={rate}
                onChange={e => setRate(Number(e.target.value))}
                className="border rounded-lg p-2 w-24"
                required
                placeholder="Rate (1-5)"
              />
              <span className="text-gray-500">/5</span>
            </div>
            {commentError && <div className="text-red-600">{commentError}</div>}
            {commentMsg && <div className="text-green-600">{commentMsg}</div>}
            <button
              type="submit"
              disabled={commentLoading || !commentText.trim()}
              className="bg-[#E30E0E] text-white rounded-md py-2 font-bold"
            >
              {commentLoading ? "Submitting..." : "Submit Comment"}
            </button>
          </form>

          {/* Comments List */}
          <div className="mt-6 w-full max-w-lg">
            <h2 className="font-bold text-lg mb-2">Comments</h2>
            {comments.length === 0 && (
              <div className="text-gray-500">No comments yet.</div>
            )}
            <ul className="flex flex-col gap-3">
  {comments
    .filter(c => !c.reply_on_id)
    .map((c, i) => {
      // امتیاز مربوط به این کامنت (بر اساس user_id)
      const userRate = rates.find(r => String(r.user_id) === String(c.commenter_id));
      return (
        <li key={c.comment_id || i} className="bg-gray-50 p-3 rounded shadow text-left">
          <div className="text-sm font-bold mb-1 flex items-center gap-2">
            {c.commenter_name || "User"}
            {userRate && (
              <span className="bg-yellow-100 px-2 py-1 rounded text-yellow-700 text-xs">
                ⭐ {userRate.rate}
              </span>
            )}
          </div>
          <div className="text-gray-800">{c.comment_text}</div>
          <div className="text-xs text-gray-400">media_id: {c.media_id || "none"}</div>
          {c.media_id && <ShowCommentImage media_id={c.media_id} />}
          {c.comment_date && (
            <div className="text-gray-400 text-xs mt-1">
              {new Date(c.comment_date).toLocaleString("en-US")}
            </div>
        )}

                    {/* Replies */}
                    <div className="ml-4 mt-2">
                      {comments
                        .filter(r => r.reply_on_id === c.comment_id)
                        .map((r, j) => (
                          <div
                            key={r.comment_id || `reply-${j}`}
                            className="bg-gray-100 p-2 rounded mt-1"
                          >
                            <span className="font-bold">{r.commenter_name || "User"}:</span>{" "}
                            {r.comment_text}
                            {/* تصویر ریپلای */}
{r.media_id && <ShowCommentImage media_id={r.media_id} />}

                            {r.comment_date && (
                              <span className="text-xs text-gray-400 ml-2">
                                {new Date(r.comment_date).toLocaleString("en-US")}
                              </span>
                            )}
                          </div>
                        ))}
                    </div>

                    {/* Reply form */}
                    <button
                      className="text-blue-600 text-xs mt-2"
                      onClick={() => {
                        setReplyTo(c.comment_id);
                        setReplyText("");
                        setReplyImage(null);
                        setReplyImageId(null);
                        setCommentError("");
                        setCommentMsg("");
                      }}
                    >
                      Reply
                    </button>
                    {replyTo === c.comment_id && (
                      <form
                        className="mt-2 flex flex-col gap-2"
                        onSubmit={e => handleReplySubmit(e, c.comment_id)}
                      >
                        <div className="flex gap-2">
                          <input
                            value={replyText}
                            required
                            minLength={2}
                            maxLength={200}
                            onChange={e => setReplyText(e.target.value)}
                            placeholder="Write a reply..."
                            className="border rounded-lg p-2 flex-1"
                          />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleReplyImageChange}
                          />
                        </div>
                        {replyImage && (
                          <img
                            src={URL.createObjectURL(replyImage)}
                            alt="reply preview"
                            style={{ maxWidth: 100, marginTop: 4 }}
                          />
                        )}
                        <div className="flex gap-2 mt-1">
                          <button
                            type="submit"
                            className="bg-blue-600 text-white px-3 rounded"
                            disabled={commentLoading}
                          >
                            Send
                          </button>
                          <button
                            type="button"
                            onClick={() => setReplyTo(null)}
                            className="text-gray-600"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </li>
                )})}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutBusiness;
