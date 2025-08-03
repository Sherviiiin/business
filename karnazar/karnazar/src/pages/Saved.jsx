import { useEffect, useState } from "react";
import BurgerCard from "../components/BugerCard";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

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

const Saved = () => {
  const [savedList, setSavedList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const userId = getUserIdFromToken();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        // گرفتن لیست سیو شده‌ها
        const res = await fetch(`/api/comment-core/user-activities?user_id=${userId}`, {
          headers: { Authorization: "Bearer " + token },
        });
        if (!res.ok) throw new Error("failed");
        const data = await res.json();
        const saves = data.message?.user_saves || [];

        // گرفتن اطلاعات هر کسب‌وکار
        const businessDetails = await Promise.all(
          saves.map(async (item) => {
            const bRes = await fetch(`/api/business-core/business?business_id=${item.business_id}`);
            if (!bRes.ok) return null;
            const bData = await bRes.json();
            if (bData.result && bData.message) {
              return {
                restaurantName: bData.message.business_name,
                address: bData.message.business_address,
                businessId: item.business_id,
              };
            }
            return null;
          })
        );

        setSavedList(businessDetails.filter(Boolean));
      } catch {
        setSavedList([]);
      }
      setLoading(false);
    };

    if (userId && token) fetchSaved();
    else {
      setLoading(false);
      // ریدایرکت به لاگین (اختیاری)
      // navigate("/login");
    }
  }, [userId, token, navigate]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <hr className="my-4 border-gray-300 w-full" />

      <main className="flex-grow">
        <p className="text-[15px] text-gray-400 ml-10">User {'>'} Saved</p>
        <h1 className="font-bold text-[30px] ml-10">Saved</h1>
        <div className="flex flex-wrap gap-6 justify-center p-5">
          {loading ? (
            <div>Loading...</div>
          ) : savedList.length > 0 ? (
            savedList.map((item, idx) => (
              <BurgerCard
                key={item.businessId || idx}
                restaurantName={item.restaurantName}
                address={item.address}
              />
            ))
          ) : (
            <div className="text-gray-400">No saved businesses.</div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Saved;
