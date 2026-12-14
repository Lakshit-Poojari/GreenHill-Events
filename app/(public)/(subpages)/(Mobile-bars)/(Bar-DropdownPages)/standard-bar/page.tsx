import SectionHeading from "@/components/public/SectionHeading";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Standard Bar - GreenHillEvent",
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
      <div
        className="mx-4 pt-26 sm:mx-6 md:mx-10 lg:mx-16 xl:mx-16.25 text-[#C9AC8C] text-[20.4px] items-start italic text-justify space-y-1.5 my-6 py-3 
        font-['Old_Standard_TT']"
      >
        <SectionHeading title="Standard Bar" />

        <div className="text-[#E5DED6] pt-7 mt-4 leading-relaxed">
          {/* Cash Bar Description */}
          <div>
            <p>
              We attend your event with our experienced team of bar staff and a
              full range of mouth-watering drinks designed by us or chosen by
              you.
              <br />
              We are personal license holders, we will formally take care of the
              TENS application if one is required.
              <br />
              Cash and payments are taken. We use izettle or sumup.
              <br />A hire fee (
              <span className="font-medium text-[#C9AC8C]">from £250</span>
              ) is payable with an agreed minimum spend.
              <br />A cash bar is a very simple option. Your guests simply pay
              for their own drinks (wines, beers, spirits, soft drinks) by cash
              or by card.
            </p>
          </div>

          {/* Package Inclusions */}
          <div
            className="
      group relative isolate mt-6
      overflow-hidden rounded-xl
      bg-[#C9AC8C]/5
      ring-1 ring-inset ring-[#C9AC8C]/20
      px-4 py-5 sm:px-6
      transition-all duration-500 ease-out
      hover:ring-[#C9AC8C]/50
      hover:shadow-[0_8px_30px_rgba(201,172,140,0.08)]
    "
          >
            {/* Animated Top Accent */}
            <div
              aria-hidden="true"
              className="
        pointer-events-none absolute inset-x-0 top-0
        h-0.5 origin-left scale-x-0
        bg-[#C9AC8C]
        transition-transform duration-500 ease-out
        group-hover:scale-x-100
        motion-reduce:transition-none
      "
            />

            {/* Subtle Background Gradient */}
            <div
              aria-hidden="true"
              className="
        pointer-events-none absolute inset-0 -z-10
        bg-linear-to-br from-[#C9AC8C]/5
        via-transparent to-transparent
      "
            />

            {/* Package Heading */}
            <p className="mb-3 tracking-wide text-[#C9AC8C]">
              Included in our package:
            </p>

            {/* Animated Divider */}
            <div
              className="
        mb-4 h-px w-12 bg-[#C9AC8C]/50
        transition-all duration-500
        group-hover:w-20
        group-hover:bg-[#C9AC8C]
        motion-reduce:transition-none
      "
            />

            {/* Package List */}
            <ul className="mx-4 list-disc space-y-2 marker:text-[#C9AC8C]">
              <li>
                Hire of one of our horsebox or pop up bar for the duration of
                your event
              </li>
              <li>Minimum of 2 friendly bar staff</li>
              <li>Bio degradable plastic cups with paper straws</li>
              <li>Ice and fruit</li>
              <li>Travel costs included</li>
              <li>Set up time and set down time</li>
              <li>TENS – Temporary Events Notice applied for by us</li>
              <li>Personalised chalk boards with your menu</li>
            </ul>
          </div>

          {/* Enquiry Button */}
          <div className="flex justify-center">
            <Link
              href="/contact-us"
              className="
        group relative isolate inline-flex
        items-center justify-center overflow-hidden
        mt-12 mb-5 text-[1.25rem]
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
