import { FaGlobe } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaLink } from "react-icons/fa";

import MarqueeText from '../Marquee/MarqueeText';

const Footer = () => {
    return (
        <section className='w-screen h-dvh px-6 mt-10'>
            <p className='text-[.7rem] text-[#eae5dd] choose-subtitle mt-10'>Thanks for visiting!<br />Check out more of my work below</p>
            <div>
                <MarqueeText />
            </div>

            <div className='flex justify-between items-center text-2xl mt-14'>
                <h3 className='text-[#b1a696]'>This website is just the concept<br />
                    work done by—Aman Khan to showcase<br />
                    my capabilities.<br /><br />
                    If you would like to outsource a similar<br />
                    website project—<a href="https://aman7r.github.io/MyPortfolio/" target="_blank" rel="noopener noreferrer" className='text-[#f4efe7] hover:text-[#c4c1b9] underline'> contact me.</a>
                </h3>

                <div className='flex flex-col justify-center items-end'>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Welcome</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Introduction</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Houses</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Why Capsules®</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Activites</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Feedback</a>
                </div>
            </div>

            <div className="w-full flex justify-between items-center mt-20">
                <div className="flex justify-center items-center gap-1">
                    <a href="https://aman7r.github.io/MyPortfolio/" target="_blank" rel="noopener noreferrer" className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5] hover:bg-[#c4c1b9] hover:text-[#181717] transition-all'><FaGlobe className="text-xl" /></a>
                    <a href="https://www.instagram.com/aman.devo" target="_blank" rel="noopener noreferrer" className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5] hover:bg-[#c4c1b9] hover:text-[#181717] transition-all'><FaInstagram className="text-xl" /></a>
                    <a href="https://www.linkedin.com/in/itsamanhere/" target="_blank" rel="noopener noreferrer" className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5] hover:bg-[#c4c1b9] hover:text-[#181717] transition-all'><CiLinkedin className="text-xl" /></a>
                    <a href="https://linktr.ee/real_aman.26?/" target="_blank" rel="noopener noreferrer" className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5] hover:bg-[#c4c1b9] hover:text-[#181717] transition-all'><FaLink className="text-xl" /></a>
                </div>

                <div>
                    <p className="text-[0.8rem] text-[#b1a696] text-right">
                        Project by Aman Khan<br />
                        Built with React + Vite + GSAP
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Footer;
