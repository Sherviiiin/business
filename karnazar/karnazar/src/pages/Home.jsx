import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import BusinessCard from "../components/BusinessCard";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import restaurant from "../icons/restaurant.png";
import car from "../icons/car.png";
import house from "../icons/house.png";
import more from "../icons/more.png";

const basicCategories = [
  { id: 5, name: "Restaurant", icon: restaurant },
  { id: 4, name: "Automotive", icon: car },
  { id: 6, name: "Home Services", icon: house },
  { id: "more", name: "More", icon: more },
];

const Home = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [allCategories, setAllCategories] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  // گرفتن مقدار search و categories از query string
  const query = new URLSearchParams(location.search);
  const searchText = query.get("search") || "";
  const selectedCategory = query.get("categories") || "";

  // گرفتن لیست بیزینس‌ها طبق فیلترها
  useEffect(() => {
    setLoading(true);
    let apiUrl = "/api/business-core/businesses-list";
    const params = [];
    if (searchText) params.push(`business_name=${encodeURIComponent(searchText)}`);
    if (selectedCategory && selectedCategory !== "more")
      params.push(`categories=${selectedCategory}`);

    if (params.length > 0) apiUrl += "?" + params.join("&");

    axios
      .get(apiUrl)
      .then((res) => {
        if (res.data.result) setBusinesses(res.data.message);
        else setBusinesses([]);
      })
      .catch(() => setBusinesses([]))
      .finally(() => setLoading(false));
  }, [searchText, selectedCategory]);

  // گرفتن همه‌ی کتگوری‌ها از API وقتی More زده شد
  useEffect(() => {
    if (showAllCategories) {
      axios
        .get("/api/business-core/categories")
        .then((res) => setAllCategories(res.data.message || []))
        .catch(() => setAllCategories([]));
    }
  }, [showAllCategories]);

  // کلیک روی دسته اصلی یا more
  const handleCategoryClick = (catId) => {
    if (catId === "more") {
      setShowAllCategories(true);
      // فیلتر رو برندار، فقط دسته‌های کامل رو نشون بده
      return;
    }
    setShowAllCategories(false);
    let params = [];
    if (searchText) params.push(`search=${encodeURIComponent(searchText)}`);
    if (catId) params.push(`categories=${catId}`);
    navigate(`/?${params.join("&")}`);
  };

  // کلیک روی کتگوری‌های نمایش‌داده‌شده داخل More
  const handleAllCategoryClick = (catId) => {
    setShowAllCategories(false);
    let params = [];
    if (searchText) params.push(`search=${encodeURIComponent(searchText)}`);
    if (catId) params.push(`categories=${catId}`);
    navigate(`/?${params.join("&")}`);
  };

  return (
    <>
      <div
        className="w-screen h-[350px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/background.jpg')" }}
      >
        <Header />
      </div>
      <h1 className="flex justify-center font-bold text-[30px] pt-5">
        Business Lists
      </h1>
      <div className="flex flex-wrap gap-6 justify-center p-5">
        {loading ? (
          <div>در حال بارگذاری...</div>
        ) : businesses.length === 0 ? (
          <div>هیچ کسب‌وکاری یافت نشد.</div>
        ) : (
          businesses.map((biz) => (
            <BusinessCard
              key={biz.business_id}
              name={biz.business_name}
              city={biz.business_city}
              categories={biz.business_categories}
              avgRate={biz.business_avg_rate}
              comments={biz.business_comments}
              onClick={() =>
                navigate(`/aboutbusiness?business_id=${biz.business_id}`)
              }
            />
          ))
        )}
      </div>
      <h1 className="flex justify-center font-bold text-[30px] pt-5">
        Categories
      </h1>
      <div className="flex flex-row justify-center gap-5 p-5">
        {basicCategories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => handleCategoryClick(cat.id)}
            className={`border border-gray-300 h-[200px] w-[200px] flex flex-col items-center justify-center cursor-pointer
              ${String(selectedCategory) === String(cat.id) ? "border-2 border-[#E30E0E]" : ""}
              ${cat.id === "more" && showAllCategories ? "border-2 border-blue-400" : ""}`}
            style={{ transition: "border 0.15s" }}
          >
            <img src={cat.icon} alt={cat.name} />
            <h1>{cat.name}</h1>
          </div>
        ))}
      </div>

      {/* More categories modal or box */}
      {showAllCategories && (
        <div className="flex flex-wrap gap-3 justify-center bg-white p-5 border rounded-lg max-w-5xl mx-auto mb-7 shadow">
          {allCategories.length === 0 ? (
            <div>در حال دریافت کتگوری‌ها...</div>
          ) : (
            allCategories.map((cat) => (
              <div
                key={cat.category_id}
                onClick={() => handleAllCategoryClick(cat.category_id)}
                className={`border border-gray-300 px-7 py-3 rounded cursor-pointer hover:bg-gray-100 
                  ${String(selectedCategory) === String(cat.category_id) ? "bg-[#E30E0E] text-white font-bold" : ""}`}
              >
                {cat.category_name}
              </div>
            ))
          )}
        </div>
      )}
      <Footer />
    </>
  );
};

export default Home;
