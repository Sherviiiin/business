import burger from "../images/burger.jpg"
import redLocation from "../icons/redLocation.png"

const BurgerCard = (props) => {
    return(
        <div className="flex bg-white shadow-lg border border-gray-300 mx-5  rounded-xl w-full">
            <div>
                <img src={burger} 
                alt="burger"
                className="h-[120px] w-[170px] rounded-lg m-5" />
            </div>
            <div className="pt-5">
                <h1 className="font-bold text-[20px]">{props.restaurantName}</h1>
                <div className="flex">
                    <img src={redLocation} alt="location" className="h-[25px] w-[25px]" />
                    <p>{props.address}</p>
                </div>

            </div>
        </div>
    )
};
export default BurgerCard