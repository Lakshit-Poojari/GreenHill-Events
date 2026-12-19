import Link from "next/link";
import React from "react";

const MobileBarIntro = () => {
  return (
    <div className="text-center mx-4 sm:mx-6 md:mx-10 lg:mx-16 xl:mx-16.25 py-6 ">
      <div className="group">
        {/* Heading */}
        <p
          className="
      font-['Cormorant_Garamond']
      italic font-bold text-[27.2px]
      tracking-[4.08px] text-[#C9AC8C]
      transition-colors duration-500
      group-hover:text-[#E2C7A8]
    "
        >
          Bring a touch of Mayfair to your event.
        </p>

        {/* Animated Decorative Accent */}
        <div
          aria-hidden="true"
          className="
      mt-2 mb-4 h-px w-12 rounded-full
      bg-[#C9AC8C]/60
      transition-all duration-500 ease-out
      group-hover:w-20
      group-hover:bg-[#C9AC8C]
      motion-reduce:transition-none
    "
        />

        {/* Description */}
        <div
          className="
      text-left italic text-[20.4px]
      leading-6 tracking-[0.6px]
      font-['Cormorant_Garamond']
      text-[#E5DED6] space-y-3
    "
        >
          <p>
            The Greenhill Bar is a fleet of rice horsebox trailers which have
            been beautifully renovated to create{" "}
            <span className="text-[#C9AC8C]">modern, stylish mobile bars.</span>
          </p>

          <p>
            Likened to a mobile Mayfair wine bar, our offering is based around
            an extensive{" "}
            <span className="text-[#C9AC8C]">
              gin, champagne and prosecco menu.
            </span>{" "}
            We can also provide a wide range of cocktails and bottled beers.
          </p>

          <p>
            All of our drinks are beautifully presented in{" "}
            <span className="text-[#C9AC8C]">fully recyclable plastics,</span>{" "}
            something we know is a priority to many of our clients.
          </p>
        </div>
      </div>

      <div className="w-full px-4 sm:px-0">
        <Link href="/contact-us">
          <button
            className="mt-8 mb-5 w-full sm:w-auto rounded-4xl border-2 sm:border-3 border-white px-5 py-3 sm:px-8 md:px-10 text-sm sm:text-base 
              md:text-lg lg:text-[1.25rem] leading-tight text-[#C9AC8C] transition duration-300 animate-[shake-horizontal_3.5s_cubic-bezier(.455,.03,.515,.955)_infinite_both]
              hover:bg-[#C9AC8C] hover:text-black "
          >
            CONTACT US FOR MORE INFORMATION
          </button>
        </Link>
      </div>
    </div>
  );
};

export default MobileBarIntro;
