import redLocation from "../icons/redLocation.png"
import time from "../icons/time.png"

const MoreAboutBusiness = (props) => {
    return(
        <div className="w-[600px]">
            <h1 className="font-bold text-[20px] ">More about me</h1>
            <div className="bg-white shadow-lg border border-gray-300   rounded-md  h-40 items-center p-3 flex flex-col gap-2 items-start">
                <p>{props.since}</p>
                <div className="flex">
                    <img 
                    src={redLocation} 
                    alt="location"
                    className="h-[25px] w-[25px]"  />
                    <p>{props.location}</p>

                </div>
                <div className="flex">
                    <img 
                    src={time} 
                    alt="location"
                    className="h-[25px] w-[25px]" />
                    <p>{props.time}</p>

                </div>

            </div>

        </div>
    )
};
export default MoreAboutBusiness;