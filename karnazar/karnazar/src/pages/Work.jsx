import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import star from "../icons/star.png";
import camera from "../icons/camera.png";
import save from "../icons/save.png";
import redLocation from "../icons/redLocation.png";
import ReviewCard from "../components/ReviewCard";
import Footer from "../components/Footer";

const Work = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [business, setBusiness] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetch(`/api/business-core/business?business_id=${id}`)
      .then(res => res.json())
      .then(data => setBusiness(data?.message || null))
      .catch(() => setBusiness(null));

    fetch(`/api/comment-core/business-page-interactions?business_id=${id}`)
      .then(res => res.json())
      .then(data => setComments(data?.message?.business_comments || []))
      .catch(() => setComments([]))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    const token = localStorage.getItem("token");
    const userId = (() => {
      try {
        const t = localStorage.getItem("token");
        return JSON.parse(atob(t.split('.')[1])).user_id;
      } catch { return null; }
    })();
    if (!userId || !token) {
      alert("Please log in to save this business.");
      return;
    }
    try {
      const res = await fetch("/api/comment-core/new-save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ user_id: userId, business_id: parseInt(id) }),
      });
      if (res.ok) {
        alert("Business saved successfully!");
      } else {
        alert("Failed to save business.");
      }
    } catch {
      alert("Server error. Please try again.");
    }
  };

  if (!id) {
    return <div className="p-10 text-red-500">Error: Business ID is missing!</div>;
  }

  return (
    <>
      <Header />
      <div
        style={{ backgroundImage: `url('/burger.jpg')` }}
        className="w-screen h-[400px] bg-cover bg-center bg-no-repeat relative"
      >
        <h1 className="absolute bottom-20 left-15 font-bold text-[50px] text-white drop-shadow-lg">
          {business?.business_name || "Business name"}
        </h1>
      </div>

      <div className="flex p-5 gap-x-4">
        <button
          type="button"
          className="bg-[#E30E0E] flex rounded w-40 h-15 items-center justify-center"
          onClick={() => navigate(`/writereview/${id}`)}
        >
          <img src={star} alt="star" className="w-[27px] h-[27px]" />
          <span>Write a review</span>
        </button>

        <button
          type="button"
          className="border flex rounded w-40 h-15 items-center justify-center"
          onClick={() => navigate(`/addphoto/${id}`)}
        >
          <img src={camera} alt="camera" className="w-[27px] h-[27px]" />
          <span>Add photo</span>
        </button>

        <button
          type="button"
          className="border flex rounded w-40 h-15 items-center justify-center"
          onClick={handleSave}
        >
          <img src={save} alt="save" className="w-[27px] h-[27px]" />
          <span>Save</span>
        </button>
      </div>

      <hr className="my-4 border-gray-400 w-full" />
      <h1 className="font-bold text-[25px] pl-5">Location & Hours</h1>
      <div className="flex p-5">
        <img src={redLocation} alt="location" className="h-[30px] w-[30px]" />
        <p className="text-[20px]">{business?.business_address || "Not provided"}</p>
      </div>

      <hr className="my-4 border-gray-400 w-full" />
      <h1 className="font-bold text-[25px] pl-5">Reviews</h1>
      <div className="flex flex-wrap gap-6 justify-center p-5">
        {loading ? (
          <div>Loading...</div>
        ) : comments.length === 0 ? (
          <div className="text-gray-400">No comments yet.</div>
        ) : (
          comments.map((item, index) => (
            <ReviewCard
              key={item.comment_id || index}
              username={item.comment_by_roll || "User"}
              comment={item.comment_text}
              showButton={false}
            />
          ))
        )}
      </div>
      <Footer />
    </>
  );
};

export default Work;
