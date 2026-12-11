import SectionHeading from "@/components/public/SectionHeading";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";

export const metadata: Metadata = {
  title: "Careers - GreenHillEvent",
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
      <div className="mx-4 pt-26 sm:mx-10 md:mx-14 lg:mx-16 xl:mx-16.25">
        <SectionHeading title="Careers" />

        <div className="mt-6 grid grid-cols-1 gap-8 py-3 md:grid-cols-2 lg:gap-12">
          {/* Careers Content */}
          <div className="relative text-justify font-['Old_Standard_TT'] text-[20.4px] italic leading-relaxed text-[#C9AC8C]">
            {/* Decorative Accent */}
            <div className="mb-6 h-[2px] w-16 rounded-full bg-[#C9AC8C]/70" />

            <p className="pb-3">
              As a rapidly growing business we are constantly in search of new
              talent: not only when it comes to acts and artists, but also when
              it comes to the diverse range of careers within the entertainment,
              events and hospitality industry.
            </p>

            <p className="pb-3">
              Our Head Office is in Surrey. We provide entertainment, bar
              services and event management across the UK including London, The
              South West, South East, East Midlands, West Midlands, Home
              Counties, Cheshire, Yorkshire & Lancashire. Additionally we work
              overseas and travel extensively in Europe, America, Africa, Asia,
              Dubai, Abu Dhabi, Australia & New Zealand.
            </p>

            <p className="pb-3">
              If you are looking to further your career in the events, bar or
              hospitality industry and would like to work at the many events
              such as large-scale awards ceremonies, intimate conferences, team
              building, Brand Activations, Product Launches, Christmas Parties,
              Summer Parties, Sales Conferences, Weddings, anniversaries,
              bar/bat mitzvahs, private parties, music festivals & sporting
              events at some of the most sought-after locations and venues then
              drop us your CV.
            </p>
          </div>

          {/* Careers Image */}
          <div className="flex items-center justify-center">
            <div
              className="
        group relative w-full max-w-150
        overflow-hidden rounded-2xl
        border border-[#C9AC8C]/30
        bg-[#181616] p-2
        shadow-[0_12px_35px_rgba(0,0,0,0.25)]
        transition-all duration-500 ease-out
        hover:-translate-y-1
        hover:border-[#C9AC8C]/70
        hover:shadow-[0_18px_45px_rgba(201,172,140,0.14)]
        motion-reduce:transform-none
      "
            >
              {/* Animated Top Accent */}
              <div
                className="
          absolute inset-x-2 top-2 z-20
          h-[2px] origin-left scale-x-0
          rounded-full bg-[#C9AC8C]
          transition-transform duration-500
          group-hover:scale-x-100
        "
              />

              {/* Image Container */}
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/About/Careers.jpg"
                  alt="Greenhill Events Careers"
                  width={600}
                  height={1600}
                  className="
            h-auto w-full max-w-150 object-contain
            transition-transform duration-700 ease-out
            group-hover:scale-[1.04]
            motion-reduce:transform-none
          "
                />

                {/* Subtle Image Overlay */}
                <div
                  className="
            pointer-events-none absolute inset-0
            bg-gradient-to-t from-black/15
            via-transparent to-transparent
            transition-opacity duration-500
            group-hover:opacity-0
          "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
