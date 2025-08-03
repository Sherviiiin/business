import accountBlack from "../icons/accountBlack.png"
import { Link } from "react-router-dom";

const EditProfileForm = () => {
    return(
    <div className="flex justify-center items-center h-screen ">
      <div className="flex flex-col items-center bg-white shadow-lg rounded-lg p-8">
        <img src={accountBlack} alt="profile" className="h-10 w-10" />
        <h1 className="font-bold text-2xl text-black">Edit profile</h1>
 

        <form  className="flex flex-col p-4 w-full ">
          <label htmlFor="username" className="font-bold my-2 text-[#E30E0E]">
            email
          </label>
          <input
            type="username"
            id="username"
            name="username"
            placeholder="enter your email"
            className="form-input w-full  py-2 border rounded-lg text-gray-400 focus:ring-[#c89933] p-2 h-8"

            required
          />

          <label htmlFor="password" className="font-bold my-2 text-[#E30E0E]">
            password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="......"
            className="form-input w-full  justify-center  py-2 border rounded-lg text-gray-400 focus:ring-[#c89933] p-2 h-8 text-lg"
            required
          />
          <label htmlFor="rePassword" className="font-bold my-2 text-[#E30E0E] pt-1">
            Re-enter Password
          </label>
          <input
            type="password"
            id="rePassword"
            name="rePassword"
            placeholder="Re-enter your password"
            className="form-input w-full  justify-center  py-2 border rounded-lg text-gray-400 focus:ring-[#c89933] p-2 h-8 text-sm"
            required
          />



          {/* <Button text="Login" type="submit" className="" /> */}
          <Link>
            <button
            type="button"
            className="bg-[#E30E0E] h-[30px] w-full rounded-md text-[15px] font-bold mt-4">
                Edit
            </button>
          </Link>

        </form>
      </div>
    </div>
    )
};
export default EditProfileForm