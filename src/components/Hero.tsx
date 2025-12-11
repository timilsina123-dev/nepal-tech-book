import React from "react";
import HeroImage from "./../assets/heroImage.svg";
import { MoveRight } from "lucide-react";
import Tick from "./../assets/tick.svg";
import Lock from "./../assets/lock.svg";
import Lifetime from "./../assets/lifetime.svg";
function Hero() {
  return (
    <div className="mt-14 px-3 sm:mt-20">
      <div className="flex flex-col justify-center gap-5">
        <div>
          <img
            src={HeroImage}
            alt="100% guaranteed icon"
            className="h-8 w-auto"
          />
        </div>
        <h1 className="text-2xl font-bold md:text-4xl lg:text-5xl">
          Free & Premium
          <br /> Editable Templates
          <br /> For Teacher & Office
        </h1>
        <h3 className="text-[#4B5563] max-sm:text-xs">
          Secure Downloads. Lifetime Access. Premium Quality. Get
          <br /> instant access to thousands of ebooks, software, templates, and
          <br />
          courses.
        </h3>
        <div className="mt-3 flex gap-5">
          <button className="flex items-center gap-2 rounded bg-[#4B7CC9] px-3 py-1.5 font-semibold text-white sm:px-6 sm:py-2.5">
            Browse Template
            <MoveRight className="w-4" />
          </button>
          <button className="rounded border border-gray-300 px-1 py-1.5 sm:px-4 sm:py-2.5">
            Need Custom Solution
          </button>
        </div>
        <div className="mt-5 flex gap-5 sm:mt-7">
          <div className="flex items-center gap-4 sm:gap-2">
            <img src={Tick} alt="tick icon" className="h-6 w-6 sm:h-7 sm:w-7" />
            <span className="text-xs sm:text-base">Instant Download</span>
          </div>
          <div className="flex items-center gap-4 sm:gap-2">
            <img src={Lock} alt="Lock icon" className="h-6 w-6 sm:h-7 sm:w-7" />
            <span className="text-xs sm:text-base">Secure Payment</span>
          </div>
          <div className="flex items-center gap-4 sm:gap-2">
            <img
              src={Lifetime}
              alt="infinity icon"
              className="h-6 w-6 sm:h-7 sm:w-7"
            />
            <span className="text-xs sm:text-base">Lifetime Access</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
