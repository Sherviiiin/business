// src/components/ProfilePhotoUploader.jsx
import { useState } from "react";

const ProfilePhotoUploader = ({ currentAvatar, onUploaded }) => {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [preview, setPreview] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setErr("");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/media/UploadMedia", {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data?.image_id) {
        const setRes = await fetch("/api/users/SetAvatar", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify({ image_id: data.image_id }),
        });
        if (setRes.ok) {
          onUploaded?.(); // رفرش پروفایل بعد آپلود
        } else {
          setErr("Couldn't set profile photo.");
        }
      } else {
        setErr(data?.message || "Upload failed.");
      }
    } catch {
      setErr("Server error.");
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center mt-2">
      {/* پیش‌نمایش */}
      {preview && (
        <img
          src={preview}
          alt="preview"
          className="w-36 h-36 object-cover rounded-full border mb-2"
        />
      )}
      <label className="cursor-pointer text-blue-600">
        {loading ? "Uploading..." : "Change profile photo"}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          disabled={loading}
          onChange={handleFileChange}
        />
      </label>
      {err && <div className="text-red-500">{err}</div>}
    </div>
  );
};

export default ProfilePhotoUploader;
