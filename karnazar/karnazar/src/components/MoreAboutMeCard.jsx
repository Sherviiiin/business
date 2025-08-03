const MoreAboutMeCard = ({ name, email, since }) => {
  return (
    <div className="w-[320px]">
      <h1 className="font-bold text-[20px] mb-2">Account details</h1>
      <div className="bg-white shadow-lg border border-gray-200 rounded-md flex flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-600">Name:</span>
          <span className="text-gray-800">{name || "Not set"}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-600">Email:</span>
          <span className="text-gray-800">{email || "Not set"}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-600">Member since:</span>
          <span className="text-gray-800">{since || "Not set"}</span>
        </div>
      </div>
    </div>
  );
};

export default MoreAboutMeCard;
