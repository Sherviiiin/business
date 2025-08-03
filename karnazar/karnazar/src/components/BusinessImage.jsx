import { useEffect, useState } from "react";
import axios from "axios";

// eslint-disable-next-line react/prop-types
const BusinessImage = ({ image_id, size = 180 }) => {
  const [imgUrl, setImgUrl] = useState(null);

  useEffect(() => {
    if (!image_id) {
      setImgUrl(null);
      return;
    }
    const token = localStorage.getItem("token");

    axios
      .post(
        "/api/media/GetMedia",
        { mongo_id: image_id }, // حتماً این ساختار ورودی POST رو درست کن
        {
          headers: { Authorization: "Bearer " + token },
          responseType: "blob",
        }
      )
      .then((res) => {
        setImgUrl(URL.createObjectURL(res.data));
      })
      .catch(() => setImgUrl(null));

    // Clean up url
    return () => {
      if (imgUrl) URL.revokeObjectURL(imgUrl);
    };
    // eslint-disable-next-line
  }, [image_id]);

  if (!image_id || !imgUrl)
    return (
      <div
        style={{
          width: size,
          height: size,
          background: "#f5f5f5",
          borderRadius: "100%",
        }}
      />
    );

  return (
    <img
      src={imgUrl}
      alt="Business"
      style={{ width: size, height: size, borderRadius: "100%", objectFit: "cover" }}
    />
  );
};

export default BusinessImage;
