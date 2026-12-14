import SectionHeading from "@/components/public/SectionHeading";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Dry Hire - GreenHillEvent",
  // description: "",     ###############################################################
  icons: {
    icon: "/faviconV2.png",
    shortcut: "/faviconV2.png",
    apple: "/faviconV2.png",
  },
};

const page = () => {
  return (
    <>
      <div className="mx-4 pt-26 sm:mx-6 md:mx-10 lg:mx-16 xl:mx-16.25 text-[#C9AC8C] italic font-['Old_Standard_TT']">
        <SectionHeading title="Dry Hire" />

        <div className="py-6">
          {/* Hire Description */}
          <div
            className="
      text-[20.4px] items-start italic text-justify
      space-y-1.5 my-6 py-3
      font-['Old_Standard_TT'] leading-relaxed text-[#E5DED6]
    "
          >
            <p>
              Simply hire just the horsebox, fully equipped ready for service.
              We will deliver, set-up and collect. This is ideal for venues that
              already have a bar team, to compliment an existing bar, provide
              additional refrigeration facilities, for caterers providing
              drinks, or for those who simply wish to throw their own party and
              provide the drink. We have also worked with various brands who
              wish to wrap our horse box with their branding and serve their
              products.
            </p>

            <p>A refundable damage deposit is required.</p>

            <p>Bar Staff optional.</p>

            {/* Starting Price */}
            <p
              className="
        group relative w-fit
        border-l-2 border-[#C9AC8C]
        bg-linear-to-r from-[#C9AC8C]/10 to-transparent
        px-4 py-2
        tracking-wide text-[#C9AC8C]
        transition-all duration-500 ease-out
        hover:from-[#C9AC8C]/20
      "
            >
              Prices start from £550
            </p>
          </div>

          {/* Enquiry Button */}
          <div className="flex justify-center">
            <Link
              href="/contact-us"
              className="
        group relative isolate inline-flex
        items-center justify-center overflow-hidden
        mb-5 text-[1.25rem]
        border border-[#C9AC8C]
        rounded-4xl px-10 py-3
        text-[#C9AC8C]
        transition-all duration-500 ease-out
        hover:-translate-y-1
        hover:text-black
        hover:shadow-[0_8px_30px_rgba(201,172,140,0.25)]
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#C9AC8C]
        focus-visible:text-black
        motion-reduce:transition-none
        motion-reduce:hover:translate-y-0
      "
            >
              {/* Animated Background Fill */}
              <span
                aria-hidden="true"
                className="
          absolute inset-0 -z-10
          origin-left scale-x-0
          bg-[#C9AC8C]
          transition-transform duration-500 ease-out
          group-hover:scale-x-100
          group-focus-visible:scale-x-100
          motion-reduce:transition-none
        "
              />
              ENQUIRE TODAY
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
