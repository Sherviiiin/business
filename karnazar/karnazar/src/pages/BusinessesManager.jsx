import { useEffect, useState } from "react";
import BusinessCard from "../components/BusinessCard";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const BusinessesManager = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("/api/business-core/businesses-list?admin_id=me", {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setBusinesses(data.message || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <hr className="my-4 border-gray-300 w-full" />

      <main className="flex-grow">
        <p className="text-[15px] text-gray-400 ml-10">Manager {'>'} My Businesses</p>
        <h1 className="font-bold text-[30px] ml-10">My Businesses</h1>

        {loading ? (
          <div className="ml-10">Loading...</div>
        ) : businesses.length > 0 ? (
          <div className="flex flex-wrap gap-6 justify-center p-5">
            {businesses.map((biz, idx) => (
              <BusinessCard
                key={biz.business_id || idx}
                name={biz.business_name}
                city={biz.business_city}
                categories={biz.business_categories}
                avgRate={biz.business_avg_rate}
                comments={biz.business_comments}
                onClick={() => navigate(`/aboutbusiness?business_id=${biz.business_id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="ml-10 text-gray-500">No businesses found.</div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BusinessesManager;
