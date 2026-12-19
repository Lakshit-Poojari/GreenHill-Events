import Image from "next/image";
import React from "react";

const MobileBarCompany = () => {
  return (
    <>
      <div
        className="
    text-center mx-4 sm:mx-6 md:mx-10
    lg:mx-16 xl:mx-16.25 pt-6
    text-[#C9AC8C]
  "
      >
        <div className="group">
          {/* Heading */}
          <p
            className="
        font-['Cormorant_Garamond']
        italic font-bold text-[27.2px]
        tracking-[4.08px]
        transition-colors duration-500
        group-hover:text-[#E2C7A8]
      "
          >
            Companies we work with.
          </p>

          {/* Animated Decorative Accent */}
          <div
            aria-hidden="true"
            className="
        mx-auto mt-2 mb-4 h-px w-12 rounded-full
        bg-[#C9AC8C]/60
        transition-all duration-500 ease-out
        group-hover:w-20
        group-hover:bg-[#C9AC8C]
        motion-reduce:transition-none
      "
          />

          {/* Description */}
          <p
            className="
        text-justify italic text-[20.4px]
        leading-6 tracking-[0.6px]
        font-['Cormorant_Garamond']
        text-[#E5DED6]
      "
          >
            We work with a{" "}
            <span className="text-[#C9AC8C]">
              hand-picked selection of drinks and catering companies.
            </span>{" "}
            We look for{" "}
            <span className="text-[#C9AC8C]">
              independent UK-based companies
            </span>{" "}
            that provide something a little different for our clients. Whatever
            your taste, we have the contacts to make sure the bar is stocked
            just the way you want it.
          </p>
        </div>

        <div className="flex justify-center items-center py-3">
          <Image
            src="/MobileBar/Company/footer-logo.png"
            alt="Companys"
            width={400}
            height={400}
            className="w-full h-30 sm:h-60"
          />
        </div>
      </div>
    </>
  );
};

export default MobileBarCompany;
