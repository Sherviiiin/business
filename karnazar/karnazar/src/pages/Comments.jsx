import { useEffect, useState } from "react";
import CommentCard from "../components/CommentCard";
import Footer from "../components/Footer";
import Header from "../components/Header";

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

async function getBusinessName(business_id) {
  try {
    const res = await fetch(`/api/business-core/business?business_id=${business_id}`);
    const data = await res.json();
    return data?.message?.business_name || `Business #${business_id}`;
  } catch {
    return `Business #${business_id}`;
  }
}

const Comments = () => {
  const [comments, setComments] = useState([]);
  const [businessNames, setBusinessNames] = useState({});
  const [loading, setLoading] = useState(true);

  const userId = getUserIdFromToken();

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    fetch(`/api/comment-core/user-activities?user_id=${userId}`, {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
    })
      .then(res => res.json())
      .then(async (data) => {
        const _comments = data?.message?.user_comments || [];
        setComments(_comments);

        const ids = [...new Set(_comments.map(item => item.business_id))];
        const namesObj = {};
        await Promise.all(
          ids.map(async id => {
            namesObj[id] = await getBusinessName(id);
          })
        );
        setBusinessNames(namesObj);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (!userId) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex justify-center items-center">
          <div className="text-gray-400 text-xl">Please log in to see your comments.</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <hr className="my-4 border-gray-300 w-full" />
      <main className="flex-grow">
        <p className="text-[15px] text-gray-400 ml-10">User {'>'} Comments</p>
        <h1 className="font-bold text-[30px] ml-10">Comments</h1>
        <div className="flex flex-wrap gap-6 justify-center p-5">
          {loading ? (
            <div>Loading...</div>
          ) : comments.length > 0 ? (
            comments.map((item, idx) => (
              <CommentCard
                key={item.comment_id || idx}
                workName={businessNames[item.business_id] || `Business #${item.business_id}`}
                comment={item.comment_text}
              />
            ))
          ) : (
            <div className="text-gray-400">No comments found.</div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Comments;
