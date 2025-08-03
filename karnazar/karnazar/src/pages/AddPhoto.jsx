// src/pages/AddPhoto.jsx
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const AddPhoto = () => {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const _file = e.target.files[0];
    if (_file) {
      if (!_file.type.startsWith("image/")) {
        setError("Only image files are allowed.");
        setFile(null);
        setImage(null);
        return;
      }
      setImage(URL.createObjectURL(_file));
      setFile(_file);
      setError(""); // Remove old error
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");

    if (!file) {
      setError("Please select a photo.");
      return;
    }
    setLoading(true);

    const formData = new FormData();
    formData.append("photo", file);

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(`/api/business-core/businesses/${id}/photo`, {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + token
        },
        body: formData,
      });

      if (response.ok) {
        setMsg("Photo uploaded successfully!");
        setTimeout(() => navigate(`/aboutbusiness/${id}`), 1200);
      } else {
        const data = await response.json();
        setError(data.detail || "Error uploading photo.");
      }
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <hr className="my-4 border-gray-400 w-screen" />
        <h1 className="font-bold text-[30px] mx-10 my-5 text-[#E30E0E]">
          Add Photo
        </h1>
        <form className="flex flex-col items-center" onSubmit={handleSubmit}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-semibold
              file:bg-[#E30E0E] file:text-white
              hover:file:bg-red-600
              cursor-pointer"
          />
          {image && (
            <div className="mt-4">
              <p className="text-sm mb-2 font-semibold text-[20px]">Preview :</p>
              <img
                src={image}
                alt="Preview"
                className="w-64 h-64 object-cover rounded-md border"
              />
            </div>
          )}

          {error && <div className="text-red-600 mt-3">{error}</div>}
          {msg && <div className="text-green-600 mt-3">{msg}</div>}

          <button
            type="submit"
            className="text-white bg-[#E30E0E] font-bold rounded-md w-[150px] h-[40px] mx-10 my-5"
            disabled={loading}
          >
            {loading ? "Uploading..." : "Post photo"}
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default AddPhoto;
