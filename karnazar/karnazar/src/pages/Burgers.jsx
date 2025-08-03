import { useEffect, useState } from "react";
import BurgerCard from "../components/BugerCard";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Burgers = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [loading, setLoading] = useState(true);

  // فرض: category_id برای burger = 5
  const BURGER_CATEGORY_ID = 5;

  useEffect(() => {
    fetch(`/api/business-core/businesses-list?categories=${BURGER_CATEGORY_ID}`)
      .then((res) => res.ok ? res.json() : { result: false, message: [] })
      .then((data) => {
        if (data.result && Array.isArray(data.message)) {
          setRestaurantList(data.message);
        } else {
          setRestaurantList([]);
        }
        setLoading(false);
      })
      .catch(() => {
        setRestaurantList([]);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Header />
      <hr className="my-4 border-gray-300 w-full" />

      <p className="text-[15px] text-gray-400 ml-10">Restaurants {'>'} Burgers</p>
      <h1 className="font-bold text-[30px] ml-10">Top 10 best burgers</h1>
      <div className="flex flex-wrap gap-6 justify-center p-5">
        {loading ? (
          <div>Loading...</div>
        ) : (
          restaurantList.map((item, index) => (
            <BurgerCard
              key={item.business_id || index}
              restaurantName={item.business_name}
              address={item.business_address}
            />
          ))
        )}
      </div>
      <Footer />
    </>
  );
};

export default Burgers;
