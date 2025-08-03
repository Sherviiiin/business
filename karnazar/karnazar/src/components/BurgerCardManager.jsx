import burger from "../images/burger.jpg"
import { Link } from "react-router-dom";
import edit from "../icons/edit.png"

const BugerCardManager = (props) => {
   return(
    <div className="flex  items-center m-5 ">
      <div className="flex flex-col items-center bg-white shadow-lg rounded-lg p-8">
        <img src={burger} alt="profile" className="h-25 w-35 rounded-lg" />
        <h1 className="font-bold text-2xl text-black">{props.name}</h1>


        <form  className="flex flex-col p-4 w-full space-y-4 ">
            <div className="flex justify-center items-center w-full  py-2 border rounded-lg text-gray-400 focus:ring-[#c89933] p-2 h-8"> 
                <p>{props.admin}</p>
            </div>


            



            <div className="flex flex-col items-center justify-center mt-3">
                <button 
                type="button"
                className="bg-[#D9D9D9] rounded-full">
                        
                    <img 
                    src={edit} 
                    alt="edit"
                    className="h-[50px] p-1" />
                </button>
                <p>edit profile</p>


            </div>


        </form>
      </div>
    </div>
    )   
};
export default BugerCardManager;