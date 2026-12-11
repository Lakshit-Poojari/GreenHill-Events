import SectionHeading from "@/components/public/SectionHeading";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";

export const metadata: Metadata = {
  title: "Our Founder - GreenHillEvent",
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
        <SectionHeading title="Our Founder" />
        <SectionHeading title="About – Simon Greenhill" />

        <div className="mt-6 grid grid-cols-1 gap-8 py-3 md:grid-cols-2 lg:gap-12">
          {/* Founder Content */}
          <div className="relative text-justify font-['Old_Standard_TT'] text-[20.4px] italic leading-relaxed text-[#C9AC8C]">
            {/* Decorative Accent */}
            <div className="mb-6 h-0.5 w-16 rounded-full bg-[#C9AC8C]/70" />

            <p className="pb-3">
              Simon is an Actor, Singer and an Entrepreneur. He won the
              prestigious scholarship of The Stage Newspaper and received
              funding from The Sir Anthony Hopkins trust, which paved the way
              for his studies at Mountview Theatre Academy.
            </p>

            <p className="pb-3">
              As an actor, he has been fortunate to have performed in West End
              Musicals such as Joseph and the Amazing Technicolour Dreamcoat and
              The Full Monty (and, yes, he did get naked!), Operas such as
              Jonathan Dove’s Tobias and the Angel and has appeared in numerous
              plays, short films and commercials.
            </p>

            <p className="pb-3">
              Alongside the events industry Simon’s other passion as a huge
              sporting fan, he has been fortunate to have sung at many sporting
              arenas all over the world including Wembley Stadium, Twickenham,
              Lord’s, Old Trafford, Ascot Racecourse, Wentworth, Aviva Stadium
              (Dublin), Ellis Park (Johannesburg), Moses Mabhida Stadium
              (Durban), Kings Park (Durban), Ellis Park (Auckland), as well as
              performing on behalf of a number of huge sporting clubs and events
              such as Ferrari F1 (Abu Dhabi), Ryder Cup, Saracens, Harlequins,
              Exeter Chiefs, HCup, Yorkshire CCC, British Lions, Cheltenham
              Festival, Shanghai International Horse Festival.
            </p>

            <p className="pb-3">
              With his background as a performer in West End productions and in
              countless International Corporate Acts, Simon identified the need
              for a higher quality entertainment service and brought together a
              trusted team of experienced performers, musicians, choreographers
              and musical directors to create a truly bespoke service.
            </p>

            <p className="pb-3">
              Simon continues to build his artistic team with a commitment to
              maintaining quality, discovering new talent, and finding new ways
              to ensure that his new and existing clients’ events stand out.
            </p>
          </div>

          {/* Founder Image */}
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
      "
            >
              {/* Animated Top Accent */}
              <div
                className="
          absolute inset-x-2 top-2 z-20
          h-0.5 origin-left scale-x-0
          rounded-full bg-[#C9AC8C]
          transition-transform duration-500
          group-hover:scale-x-100
        "
              />

              {/* Image Container */}
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/About/Our-Founder.jpg"
                  alt="our-founder"
                  width={600}
                  height={600}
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
            bg-linear-to-t from-black/15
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
