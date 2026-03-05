import { MdArrowOutward } from "react-icons/md";
import AnimateBtn from "./AnimateBtn";

const ReserveBtn = () => {
    return (
        <div className="relative z-49">
            <a href="https://aman7r.github.io/MyPortfolio/" target="_blank" rel="noopener noreferrer" className="absolute right-6 top-[2vw] w-fit bg-[#f4efe7] px-1 py-1 flex justify-end items-center rounded-4xl gap-2 hover:scale-105 transition-transform">
                <AnimateBtn btnName="My Portfolio" href="https://aman7r.github.io/MyPortfolio/" target="_blank"/>
                <MdArrowOutward className="bg-[#2a2725] text-[#b3a694] w-[2.5vw] h-auto rounded-full p-1" />
            </a>
        </div>
    )
}

export default ReserveBtn;
