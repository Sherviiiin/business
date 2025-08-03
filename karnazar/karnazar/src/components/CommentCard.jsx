import burger from "../images/burger.jpg"

const CommentCard = (props) =>{
    return(
        <div className="bg-white shadow-lg border border-gray-300 mx-5  rounded-xl w-full">
            <div className="flex items-center gap-x-2 p-2 pl-5 pt-4">
                <img src={burger} 
                alt="account"
                className="h-[60px] w-[60px] rounded-md" />
                <h1 className="font-bold text-[20px]">{props.workName}</h1>
            </div>
            <p className="px-5 py-2">{props.comment}</p>
        </div>
    )
};
export default CommentCard;