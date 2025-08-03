import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../images/logo.png";
import search from "../icons/search.png";
import location from "../icons/location.png";
import accountBlack from "../icons/accountBlack.png";
import Modal from "./Modal.jsx";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import axios from "axios";

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [registerModalKey, setRegisterModalKey] = useState(0);
  const [user, setUser] = useState(null);
  const [dropdown, setDropdown] = useState(false);

  // شهرها و شهر انتخاب شده
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);

  // برای نمایش منو شهر
  const [locationMenuOpen, setLocationMenuOpen] = useState(false);

  // مقدار سرچ
  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();

  // گرفتن شهرها از سرور
  useEffect(() => {
    axios.get("/api/business-core/cities")
      .then(res => {
        if (res.data?.result && Array.isArray(res.data.message)) {
          setCities(res.data.message);
          setSelectedCity(res.data.message[0]); // پیش‌فرض: اولی
        }
      })
      .catch(() => setCities([]));
  }, []);

  // دریافت اطلاعات یوزر
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch("/api/users/Me", {
        headers: { Authorization: "Bearer " + token },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => setUser(data))
        .catch(() => setUser(null));
    } else {
      setUser(null);
    }
  }, [showLogin, showRegister]);

  useEffect(() => {
    const onStorage = () => setUser(null);
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setLocationMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setDropdown(false);
    navigate("/login");
    window.location.reload();
  };

  // جستجو همراه با city_id
  const handleSearch = () => {
    const params = [];
    if (searchText.trim()) params.push(`search=${encodeURIComponent(searchText.trim())}`);
    if (selectedCity?.city_id) params.push(`city=${selectedCity.city_id}`);
    const query = params.length ? `?${params.join("&")}` : "";
    navigate(`/${query}`);
  };

  const ProfileButton = () => (
    <div className="relative">
      <button
        className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded hover:bg-gray-200"
        onClick={() => setDropdown((d) => !d)}
      >
        <img
          src={user?.avatar || accountBlack}
          alt="profile"
          className="w-9 h-9 rounded-full border"
        />
        <span className="font-bold text-gray-700">{user?.name || "Me"}</span>
      </button>
      {dropdown && (
        <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow-md z-50">
          <button
            className="block px-4 py-2 text-sm w-full text-left hover:bg-gray-100"
            onClick={() => {
              navigate("/aboutme");
              setDropdown(false);
            }}
          >
            My Profile
          </button>
          <button
            className="block px-4 py-2 text-sm w-full text-left text-red-500 hover:bg-gray-100"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="w-full flex flex-row gap-3 items-center justify-center pt-2">
        <img src={logo} alt="logo" className="h-[80px]" />

        {/* Search and city */}
        <div className="flex flex-row bg-[#D9D9D9] rounded-md items-center">
          <input
            type="text"
            placeholder="Search"
            className="bg-[#D9D9D9] rounded-md h-[40px] w-[150px] p-3"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") handleSearch();
            }}
          />
          <div className="relative flex items-center gap-2 px-2">
            <span className="text-sm font-medium">{selectedCity?.city_name || ""}</span>
            <img
              src={location}
              alt="location"
              className="bg-[#D9D9D9] rounded-md w-[40px] cursor-pointer"
              onClick={() => setLocationMenuOpen(!locationMenuOpen)}
            />
            {locationMenuOpen && (
              <ul className="absolute top-[45px] right-0 bg-white border rounded shadow-md z-50 max-h-[250px] overflow-auto">
                {cities.map((city) => (
                  <li
                    key={city.city_id}
                    onClick={() => handleCitySelect(city)}
                    className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                  >
                    {city.city_name}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <img
            src={search}
            alt="search"
            className="bg-[#E30E0E] h-[40px] rounded-md cursor-pointer"
            onClick={handleSearch}
          />
        </div>

        <div className="flex justify-between gap-x-5">
          {user && (
            <button
              type="button"
              className="text-[16px] font-bold bg-green-600 rounded-md w-[170px] h-[40px] text-white"
              onClick={() => navigate("/addbusiness")}
            >
              + Add New Business
            </button>
          )}

          {user ? (
            <ProfileButton />
          ) : (
            <>
              <button
                type="button"
                className="bg-[#D9D9D9] h-[40px] w-[80px] rounded-md text-[15px] font-bold"
                onClick={() => {
                  setModalKey((prev) => prev + 1);
                  setShowLogin(true);
                }}
              >
                Log in
              </button>
              <button
                type="button"
                className="bg-[#E30E0E] h-[40px] w-[80px] rounded-md text-[15px] font-bold text-white"
                onClick={() => {
                  setRegisterModalKey((prev) => prev + 1);
                  setShowRegister(true);
                }}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>

      {/* Login/Register Modals */}
      {showLogin && (
        <Modal key={modalKey} onClose={() => setShowLogin(false)}>
          <LoginForm />
        </Modal>
      )}
      {showRegister && (
        <Modal key={registerModalKey} onClose={() => setShowRegister(false)}>
          <RegisterForm />
        </Modal>
      )}
    </>
  );
};

export default Header;
