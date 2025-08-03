// src/components/BusinessCard.jsx
const BusinessCard = ({ name, city, categories, avgRate, comments, onClick }) => (
  <div className="border rounded-lg p-4 w-[240px] cursor-pointer hover:shadow-xl" onClick={onClick}>
    <h2 className="font-bold text-xl">{name}</h2>
    <p className="text-sm text-gray-500">{city}</p>
    <p className="text-xs text-gray-700">{categories?.join(", ")}</p>
    <div className="flex justify-between mt-3">
      <span>⭐ {avgRate ?? "-"}</span>
      <span>💬 {comments ?? 0}</span>
    </div>
  </div>
);

export default BusinessCard;
