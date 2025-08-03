import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MoreAboutMeCard from "../components/MoreAboutMeCard";
import { useNavigate } from "react-router-dom";

const AboutMe = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  // Get user profile info
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setErrorMsg("");
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      try {
        const res = await fetch("/api/users/Me", {
          headers: { Authorization: "Bearer " + token },
        });
        if (!res.ok) throw new Error("Failed to load user info");
        const data = await res.json();
        setProfile(data);
        if (data.avatar) fetchAvatar(data.avatar);
        else setAvatarUrl(null);
      } catch {
        setErrorMsg("Failed to load profile info.");
        setProfile(null);
      }
      setLoading(false);
    };
    fetchProfile();
  }, [navigate]);

  // Fetch avatar image as blob
  const fetchAvatar = async (mongo_id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/media/GetMedia", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ mongo_id }),
      });
      if (!res.ok) throw new Error("Failed to fetch avatar");
      const blob = await res.blob();
      setAvatarUrl(URL.createObjectURL(blob));
    } catch {
      setAvatarUrl(null);
    }
  };

  // Handle avatar upload
  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg("");
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      // 1. Upload to media
      const res = await fetch("/api/media/UploadMedia", {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to upload image");
      const data = await res.json();
      const mongo_id = data.mongo_id;

      // 2. Update user avatar in user profile (call your backend endpoint)
      const updateRes = await fetch("/api/users/SetAvatar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ avatar: mongo_id }),
      });
      if (!updateRes.ok) throw new Error("Failed to update profile picture");

      // 3. Refresh avatar
      setProfile((p) => ({ ...p, avatar: mongo_id }));
      fetchAvatar(mongo_id);
    } catch {
      setErrorMsg("Image upload failed!");
    }
    setUploading(false);
  };

  if (loading) return <div>Loading profile...</div>;
  if (!profile) return <div>Error loading profile.</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <hr className="my-4 border-gray-400 w-full" />
      <main className="flex-grow flex flex-row items-start justify-center gap-x-20">
        {/* Left: User info */}
        <div className="flex flex-col items-center bg-white shadow-lg rounded-lg p-8 mt-6">
          <div className="mb-4">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Profile"
                className="w-36 h-36 rounded-full object-cover border-4 border-gray-300"
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-4xl text-gray-400">?</span>
              </div>
            )}
          </div>
          <label className="block">
            <span className="font-medium">Change profile picture:</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="block mt-2"
              disabled={uploading}
            />
          </label>
          {uploading && <div className="text-blue-600">Uploading image...</div>}
          {errorMsg && <div className="text-red-600">{errorMsg}</div>}

          <div className="mt-6 text-center">
            <div className="font-bold text-xl">{profile.name || "User"}</div>
            <div className="text-gray-500">{profile.email}</div>
          </div>

          <div className="flex flex-col mt-8 gap-4">
            <button
              type="button"
              className="flex items-center gap-2 w-48 rounded-md bg-gray-100 hover:bg-gray-200 px-4 py-2"
              onClick={() => navigate("/saved")}
            >
              Saved
            </button>
            <button
              type="button"
              className="flex items-center gap-2 w-48 rounded-md bg-gray-100 hover:bg-gray-200 px-4 py-2"
              onClick={() => navigate("/comments")}
            >
              Comments
            </button>
          </div>
        </div>

        {/* Right: More About Me */}
        <MoreAboutMeCard
          name={profile.name}
          email={profile.email}
          // since={profile.since} اگر فیلد دیگری داری اینجا اضافه کن
        />
      </main>
      <Footer />
    </div>
  );
};

export default AboutMe;
