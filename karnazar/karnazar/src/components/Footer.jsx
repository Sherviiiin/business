const Footer = () => {
    return(
        <div className="bg-[#E30E0E] flex flex-row justify-between gap-x-10 p-5">
            <div className="basis-1/2 pl-5">
                <h1 className="font-bold text-[18px]">About KarNazar</h1>
                <p className="text-justify w-[700px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque gravida maximus lacus quis convallis. Suspendisse ac magna quis lectus consectetur feugiat id sed leo. Phasellus tristique dictum interdum. Ut congue sodales tortor ut semper. Phasellus aliquet porta massa vel condimentum. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Phasellus fringilla accumsan efficitur. Vestibulum luctus justo eu imperdiet fermentum.</p>
            </div>
            <div className="basis-1/2">
                <h1 className="font-bold text-[18px]">Contact Us</h1>
                <p>karnazar@gmail.com</p>
            </div>
        </div>

    )
};

export default Footer;