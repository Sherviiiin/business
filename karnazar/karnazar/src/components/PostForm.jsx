// src/components/PostForm.jsx
import { useState } from "react";

// eslint-disable-next-line react/prop-types
const PostForm = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    if (!file) {
      setError("Select a file to upload");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8001/api/media/UploadMedia", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
        },
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setMsg("File uploaded!");
        setFile(null);
        onUpload && onUpload(data); // خروجی رو می‌فرستیم برای رفرش لیست
      } else {
        setError(data.message || "Upload failed.");
      }
    } catch {
      setError("Network error.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center gap-2 my-5">
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button type="submit" className="bg-[#E30E0E] text-white px-4 py-2 rounded font-bold">
        Upload
      </button>
      {msg && <div className="text-green-600">{msg}</div>}
      {error && <div className="text-red-600">{error}</div>}
    </form>
  );
};

export default PostForm;
