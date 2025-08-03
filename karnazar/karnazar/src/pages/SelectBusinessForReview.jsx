import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

const SelectBusinessForReview = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/business-core/businesses-list")
      .then(res => res.json())
      .then(data => setBusinesses(data.message || []))
      .catch(() => setBusinesses([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />
      <h1 className="font-bold text-2xl my-5 flex justify-center">Select a business to review</h1>
      <div className="flex flex-wrap gap-6 justify-center p-5">
        {loading ? (
          <div>Loading...</div>
        ) : (
          businesses.map(biz => (
            <button
              key={biz.business_id}
              className="border rounded p-4 hover:bg-gray-100 shadow"
              onClick={() => navigate(`/writereview?business_id=${biz.business_id}`)}
            >
              <div className="font-bold">{biz.business_name}</div>
              <div className="text-sm text-gray-500">{biz.business_city}</div>
            </button>
          ))
        )}
      </div>
      <Footer />
    </>
  );
};

export default SelectBusinessForReview;
