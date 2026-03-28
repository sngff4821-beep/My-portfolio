import React, { useRef, useEffect, useState } from 'react';

function HeroSection() {
  const textRef = useRef(null);
  const imgRef = useRef(null);
  const [textVisible, setTextVisible] = useState(false);
  const [imgVisible, setImgVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === textRef.current && entry.isIntersecting) setTextVisible(true);
          if (entry.target === imgRef.current && entry.isIntersecting) setImgVisible(true);
        });
      },
      { threshold: 0.3 }
    );

    if (textRef.current) observer.observe(textRef.current);
    if (imgRef.current) observer.observe(imgRef.current);

    return () => {
      if (textRef.current) observer.unobserve(textRef.current);
      if (imgRef.current) observer.unobserve(imgRef.current);
    };
  }, []);

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-slate-900 px-4">
      <div className="max-w-6xl w-full h-full flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Text */}
        <div
          ref={textRef}
          className={`text-white w-full md:w-1/2 transition-all duration-1000 order-2 md:order-1 text-center md:text-left ${
            textVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
          }`}
        >
          <h1 className="text-3xl md:text-4xl font-semibold pb-3">
            Hi, I'm <span className="text-purple-700 font-bold">Chhen</span> <br /> Chhoeung
          </h1>
          <p className="pb-3 font-semibold text-xl md:text-2xl">I am a Web Developer</p>
          <p className="pb-4 text-sm md:text-base">
            I create elegant and efficient software solutions that make a difference. Specializing in full-stack development, I bring ideas to life with code.
          </p>
          <button className="bg-purple-600 p-2 rounded-2xl hover:scale-105 duration-100">View My Work</button>
        </div>

        {/* Image */}
        <img
          ref={imgRef}
          src="src/assets/photo_2026-03-27_21-18-15.jpg"
          alt="Chhen Chhoeung"
          className={`w-48 md:w-64 h-60 md:h-80 rounded-[10%] border-white border-2 transition-all duration-1000 order-1 md:order-2 ${
            imgVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        />
      </div>
    </div>
  );
}

export default HeroSection;