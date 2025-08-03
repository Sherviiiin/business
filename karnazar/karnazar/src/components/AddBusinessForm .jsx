import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddBusinessForm = () => {
  const [form, setForm] = useState({
    business_name: "",
    business_owner: "",  
    business_address: "",
    descriptions: "",
    business_phone_contact: "",
    business_instagram: "",
    business_x: "",
    city_id: "",
    categories: [],
    image_id: "", 
  });

  const [cities, setCities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);

  const navigate = useNavigate();

  // گرفتن اسم کاربر لاگین شده (مثلاً از توکن)
  function getUserName() {
    try {
      const token = localStorage.getItem("token");
      if (!token) return "";
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.email || "";
    } catch {
      return "";
    }
  }

  useEffect(() => {
    fetch("/api/business-core/cities")
      .then(res => res.ok ? res.json() : { result: false, message: [] })
      .then(data => setCities(data.result ? data.message || [] : []))
      .catch(() => setCities([]));

    fetch("/api/business-core/categories")
      .then(res => res.ok ? res.json() : { result: false, message: [] })
      .then(data => setCategories(data.result ? data.message || [] : []))
      .catch(() => setCategories([]));
  }, []);

  // تغییرات فیلدهای فرم
  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  // تغییر دسته‌بندی
  const handleCategoryChange = e => {
    const val = Number(e.target.value);
    setForm(f => ({
      ...f,
      categories: f.categories.includes(val)
        ? f.categories.filter(c => c !== val)
        : [...f.categories, val]
    }));
  };

  // آپلود تصویر
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    setImagePreview(null);
    setForm(f => ({ ...f, image_id: "" }));

    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setImageLoading(true);

      const formData = new FormData();
      formData.append("file", file);
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("/api/media/UploadMedia", {
          method: "POST",
          headers: {
            Authorization: token ? "Bearer " + token : undefined,
          },
          body: formData,
        });
        const data = await res.json();
 if (res.ok && (data?.mongo_id || data?.image_id)) {
        setForm(f => ({ ...f, image_id: data.mongo_id || data.image_id }));
        setMsg("Photo uploaded successfully!");
        } else {
          setError(data?.message || "Failed to upload image.");
          setImagePreview(null);
        }
      } catch {
        setError("Server error during image upload.");
        setImagePreview(null);
      }
      setImageLoading(false);
    }
  };

  // ثبت بیزینس
  const handleSubmit = async e => {
    e.preventDefault();
    setMsg(""); setError("");
    setLoading(true);

      console.log('Form to send:', {
    ...form,
    city_id: Number(form.city_id),
    categories: form.categories,
    business_owner: getUserName(),
  });

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("/api/business-core/new-business", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? "Bearer " + token : undefined,
        },
        body: JSON.stringify({
          ...form,
          city_id: Number(form.city_id),
          categories: form.categories,
          //business_owner: getUserName(),
        })
      });
      const data = await res.json();
      if (res.ok && data.result) {
        setMsg("Business registered successfully!");
        if (data.business_id) {
          const myBusinesses = JSON.parse(localStorage.getItem('myBusinesses') || '[]');
          if (!myBusinesses.includes(data.business_id)) {
            myBusinesses.push(data.business_id);
            localStorage.setItem('myBusinesses', JSON.stringify(myBusinesses));
          }
        }
        setTimeout(() => navigate("/"), 1500);
      } else {
        setError(data.message || "An error occurred while registering your business.");
      }
    } catch {
      setError("Server error! Please try again later.");
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-start min-h-screen pt-8">
      <div className="flex flex-col item-center bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
        <h1 className="font-bold text-2xl text-black mb-3">Add New Business</h1>
        <form className="flex flex-col p-4 w-full space-y-3 max-w-lg" onSubmit={handleSubmit}>

          {/* آپلود عکس اختیاری */}
          <label>Business Image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={imageLoading}
            className="form-input border rounded-lg p-2"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Business Preview"
              className="w-40 h-40 object-cover rounded mb-2"
            />
          )}
          {imageLoading && <div className="text-gray-500">Uploading photo...</div>}

          <label>Business Name*</label>
          <input
            name="business_name"
            value={form.business_name}
            onChange={handleChange}
            required
            className="form-input border rounded-lg p-2"
            placeholder="e.g. Café Roma"
          />

          <label>Owner Name*</label>
<input
  name="business_owner"
  value={form.business_owner || ""}
  onChange={handleChange}
  required
  className="form-input border rounded-lg p-2"
  placeholder="e.g. Ali Rezaei"
/>


          <label>Address*</label>
          <input
            name="business_address"
            value={form.business_address}
            onChange={handleChange}
            required
            className="form-input border rounded-lg p-2"
            placeholder="Business address"
          />

          <label>Description</label>
          <textarea
            name="descriptions"
            value={form.descriptions}
            onChange={handleChange}
            className="form-input border rounded-lg p-2"
            placeholder="Short description about the business"
          />

          <label>Contact Number*</label>
          <input
            name="business_phone_contact"
            value={form.business_phone_contact}
            onChange={handleChange}
            required
            className="form-input border rounded-lg p-2"
            placeholder="e.g. +1 555-123456"
          />

          <label>Instagram</label>
          <input
            name="business_instagram"
            value={form.business_instagram}
            onChange={handleChange}
            className="form-input border rounded-lg p-2"
            placeholder="e.g. @yourbusiness"
          />

          <label>X (Twitter)</label>
          <input
            name="business_x"
            value={form.business_x}
            onChange={handleChange}
            className="form-input border rounded-lg p-2"
            placeholder="e.g. @yourbusiness"
          />

          <label>City*</label>
          <select
            name="city_id"
            value={form.city_id}
            onChange={handleChange}
            required
            className="form-input border rounded-lg p-2"
          >
            <option value="">Select city</option>
            {cities.length > 0 ? (
              cities.map(city => (
                <option key={city.city_id} value={city.city_id}>{city.city_name}</option>
              ))
            ) : (
              <option disabled>No cities available</option>
            )}
          </select>

          <label>Categories*</label>
          <div className="flex flex-wrap gap-2">
            {categories.length > 0 ? (
              categories.map(cat => (
                <label key={cat.category_id} className="flex items-center space-x-1">
                  <input
                    type="checkbox"
                    value={cat.category_id}
                    checked={form.categories.includes(cat.category_id)}
                    onChange={handleCategoryChange}
                  />
                  <span>{cat.category_name}</span>
                </label>
              ))
            ) : (
              <span className="text-gray-500">No categories available</span>
            )}
          </div>

          {error && <div className="text-red-600 mt-2">{error}</div>}
          {msg && <div className="text-green-600 mt-2">{msg}</div>}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#E30E0E] h-[40px] w-full rounded-md text-white font-bold mt-4"
          >
            {loading ? "Submitting..." : "Add Business"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBusinessForm;
