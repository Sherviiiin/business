import { useState } from "react";

import accountBlack from "../icons/accountBlack.png"
import work1 from "../images/work1.jpg"
import work2 from "../images/work2.jpg"
import like from "../icons/like.png"
import liked from "../icons/liked.jpg"


const RecentCard = (props) => {
    const [isLiked, setIsLiked] = useState(false);
    return(
        <div className="bg-white shadow-lg rounded-xl p-6 w-[450px] border border-gray-300 m-2">
          <div className="flex flex-row gap-1">
                <img src={accountBlack} alt="account" className="h-[60px] w-[60px]" />
               <div>
                    <h1 className="font-bold text-[20px]">{props.username}</h1>
                   <p className="text-[15px]">{props.time}</p>
                </div>
            </div>
            <hr className="my-4 border-gray-300 w-[400px]" />
           <p className="font-bold text-[18px]">{props.workName}</p> 
            <div className="flex flex-row gap-4 mt-2 ">
                <img src={work1} alt="work" className="h-[90px] w-[160px] rounded-xl" />
                <img src={work2} alt="work" className="h-[90px] w-[160px] rounded-xl" />
            </div>
            <div className="mt-4">
                <img
                    src={isLiked ? liked : like}
                    alt="like"
                    className="w-6 h-6 cursor-pointer h-[35px] w-[35px]"
                    onClick={() => setIsLiked(!isLiked)}
                />
            </div>
        </div>
        
    )
};
export default RecentCard;