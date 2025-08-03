

const BusinessInfoCard = ({
  name,
  address,
  description,
  city,
  owner,
  phone,
  instagram,
  x,
  categories
}) => (
  <div className="bg-white shadow-lg border border-gray-300 rounded-md w-[420px] min-h-[420px] flex flex-col items-center p-5">
    <h1 className="font-bold text-[26px] mt-2">{name}</h1>
    <div className="text-gray-600 text-sm my-2">{categories}</div>
    <div className="w-full text-left mt-2">
      <div className="mb-1"><b>Owner:</b> {owner}</div>
      <div className="mb-1"><b>City:</b> {city}</div>
      <div className="mb-1"><b>Address:</b> {address}</div>
      <div className="mb-1"><b>Phone:</b> {phone}</div>
      <div className="mb-1"><b>Instagram:</b> {instagram}</div>
      <div className="mb-1"><b>X:</b> {x}</div>
      <div className="mb-1"><b>Description:</b> {description}</div>
    </div>
  </div>
);

export default BusinessInfoCard;
