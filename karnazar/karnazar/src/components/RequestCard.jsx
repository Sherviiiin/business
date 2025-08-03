import burger from "../images/burger.jpg";

const RequestCard = (props) => {
  // props: name, address, status, date
  return (
    <div className="flex bg-white shadow-lg border border-gray-300 mx-5 rounded-xl w-full p-4 items-center gap-6">
      <img src={burger} alt="burger" className="h-[80px] w-[80px] rounded-md" />
      <div className="flex flex-col flex-grow">
        <h1 className="font-bold text-[20px]">{props.name}</h1>
        <p className="text-gray-500 text-sm">{props.address}</p>
        {props.date && (
          <p className="text-gray-400 text-xs mt-1">Requested at: {props.date}</p>
        )}
      </div>
      {props.status && (
        <span className={`px-4 py-1 rounded-md font-bold text-white text-sm ${props.status === "pending"
            ? "bg-yellow-500"
            : props.status === "approved"
              ? "bg-green-500"
              : "bg-red-500"
          }`}>
          {props.status}
        </span>
      )}
    </div>
  );
};

export default RequestCard;
