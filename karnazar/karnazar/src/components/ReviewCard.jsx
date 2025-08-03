import accountBlack from "../icons/accountBlack.png";
import reply from "../icons/reply.png"

const ReviewCard = (props) => {
    return (
        <div className="bg-white shadow-lg border border-gray-300  rounded-xl w-full relative">
            <div className="flex items-center gap-x-2 p-2">
                <img
                    src={accountBlack}
                    alt="account"
                    className="h-[50px] w-[50px]"
                />
                <h1>{props.username}</h1>
            </div>
            <p className="px-5 py-2">{props.comment}</p>

            <div className="pt-5">

                {props.showButton && (
                    <button
                        type="button"
                        className="absolute bottom-2 right-2 bg-[#E30E0E] text-black px-3 my rounded-md text-sm hover:bg-red-700 m-1 flex font-bold items-center"
                    >
                        <img 
                        src={reply} 
                        alt="reply"
                        className="h-[30px] w-[30px]" />
                        Reply
                    </button>
                )}

            </div>
        </div>
    );
};

export default ReviewCard;
