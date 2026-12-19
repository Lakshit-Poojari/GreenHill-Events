import Link from "next/link";
import React from "react";

const DryHire = () => {
  return (
    <>
      <div className="text-center mx-4 sm:mx-6 md:mx-10 lg:mx-16 xl:mx-16.25 py-6 ">
        
<div className="group text-[#C9AC8C]">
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
    Dry Hire.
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
  <p
    className="
      text-justify italic text-[20.4px]
      leading-6 tracking-[0.6px]
      font-['Cormorant_Garamond']
      text-[#E5DED6]
    "
  >
    Our stylish horse boxes are also available to dry hire. We simply
    provide the horse box and you or the venue can supply the
    refreshments. We will deliver it safely and collect it from your
    desired location.
  </p>
</div>

        <div>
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
    </>
  );
};

export default DryHire;
