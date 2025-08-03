import accountBlack from "../icons/accountBlack.png";
import { Link } from "react-router-dom";
import edit from "../icons/edit.png";

const UserCard = (props) => {
  return (
    <div className="flex items-center m-5">
      <div className="flex flex-col items-center bg-white shadow-lg rounded-lg p-8">
        <img
          src={props.avatar || accountBlack}
          alt="profile"
          className="h-16 w-16 rounded-full object-cover"
        />
        <h1 className="font-bold text-2xl text-black">{props.username}</h1>
        <hr className="my-1 border-gray-300 w-full" />

        <div className="flex flex-col p-4 w-full space-y-4">
          <div className="flex justify-center items-center w-full py-2 border rounded-lg text-gray-400 h-8">
            <p>{props.name}</p>
          </div>
          <div className="flex items-center justify-center w-full py-2 border rounded-lg text-gray-400 h-8">
            <p>{props.email}</p>
          </div>
          <div className="flex justify-center items-center w-full py-2 border rounded-lg text-gray-400 h-8">
            <p>{props.phone}</p>
          </div>
          <div className="flex flex-col items-center justify-center mt-3">
            <Link
              to={`/editprofile/${props.user_id || props.username || ""}`}
              className="bg-[#D9D9D9] rounded-full flex items-center justify-center"
            >
              <img
                src={edit}
                alt="edit"
                className="h-[36px] p-1"
              />
            </Link>
            <p>Edit profile</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default UserCard;
