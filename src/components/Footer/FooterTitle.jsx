import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useRef } from 'react';

import "./footertitle.css";

gsap.registerPlugin(SplitText, ScrollTrigger);

const FooterTitle = () => {
    const ftConRef = useRef(null);

    useGSAP(() => {
        if (!ftConRef.current) return;

        const originalHTML = ftConRef.current.querySelector(".footer-title h1").innerHTML;

        const split = new SplitText(".footer-title h1", {
            type: "chars",
            charsClass: "ftChar",
            exclude: "sub"
        });

        split.chars.forEach(char => {
            char.innerHTML = `<span>${char.innerHTML}</span>`;
        });

        const innerChars = split.chars.map(c => c.querySelector("span"));

        const sub = ftConRef.current.querySelector(".footer-title sub");
        if (sub) {
            sub.innerHTML = `<span>${sub.innerHTML}</span>`;
            const subSpan = sub.querySelector("span");
            innerChars.push(subSpan);
        }

        gsap.set(innerChars, { x: "-120%" });

        gsap.to(innerChars, {
            x: "0%",
            stagger: 0.02,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ftConRef.current,
                start: "top 90%",
                end: "top 80%",
                scrub: true,
            }
        });

        return () => {
            split.revert();
            ftConRef.current.querySelector(".footer-title h1").innerHTML = originalHTML;
        };

    }, { scope: ftConRef });

    return (
        <section ref={ftConRef} className='relative z-1 w-screen h-[40vh] border-1 border-t-[#c4c1b9]'>
            <div className='w-full flex justify-between items-center px-6 mt-8'>
                <p className='text-[#b1a696] text-[0.7rem]'>
                    Website made by—<a href="https://aman7r.github.io/MyPortfolio/" target="_blank" rel="noopener noreferrer" className='text-[#f2ede5] hover:underline'>Aman Khan</a>
                </p>
                <p className='text-[#b1a696] text-[0.7rem]'>
                    Built with <span className='text-[#f2ede5]'>React + Vite + GSAP</span>
                </p>
                <p className='text-[#b1a696] text-[0.7rem]'>
                    All rights reserved © <span className='text-[#f2ede5]'>2025</span>
                </p>
            </div>

            <div className='footer-title w-full text-center'>
                <h1 className='text-[18vw] font-bold'>
                    Capsules<sub>®</sub>
                </h1>
            </div>
        </section>
    );
};

export default FooterTitle;
