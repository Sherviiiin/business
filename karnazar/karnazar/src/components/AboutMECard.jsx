import BusinessImage from "./BusinessImage";

const AboutMeCard = (props) => {
  return (
    <div className="bg-white shadow-lg border border-gray-300 rounded-md w-[420px] h-[370px] flex flex-col justify-between p-4">
      <div className="flex flex-col items-center">
        <BusinessImage image_id={props.image_id} size={200} />
        <h1 className="font-bold text-[30px] mt-3">{props.name}</h1>
      </div>
      <div className="flex flex-row justify-center gap-x-5 pt-5"></div>
    </div>
  );
};

export default AboutMeCard;
