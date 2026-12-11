import SectionHeading from "@/components/public/SectionHeading";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";

export const metadata: Metadata = {
  title: "About Us - GreenHillEvent",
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
        <SectionHeading title="About Us" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 my-12 items-center">
          {/* About Content */}
          <div className="relative text-[#C9AC8C] text-xl italic text-justify space-y-1.5 font-['Old_Standard_TT'] leading-relaxed">
            {/* Decorative accent */}
            <div className="mb-6 h-0.5 w-16 rounded-full bg-[#C9AC8C]/70" />

            <p className="pb-3 transition-colors duration-300 hover:text-[#e1c8ad]">
              Since 2007, Greenhill Events have been forging a reputation as a
              pioneer in the event entertainment industry. With our unique
              consultative approach, we have been able to create bespoke event
              experiences for a variety of clients all over the globe.
            </p>

            <p className="pb-3 transition-colors duration-300 hover:text-[#E2C7A8]">
              Building upon our success within the United Kingdom and further
              afield into Europe, the Middle East and Asia, the business
              expanded internationally and in 2011 we opened Elegant
              Entertainment in South Africa, which serves to cover the Southern
              Hemisphere.
            </p>

            <p className="pb-3 transition-colors duration-300 hover:text-[#E2C7A8]">
              In 2016 we were commissioned to organise our first event for a
              client. Since then we have gone on to organise and event manage
              sporting lunches, hospitality events, private parties, birthday
              parties, charity events and concerts.
            </p>

            <p className="pb-3 transition-colors duration-300 hover:text-[#E2C7A8]">
              2018 saw us launch our fleet of bars. The Greenhill bars are a
              fleet of beautifully restored rice horseboxes which bring an
              elegant drinks experience to large scale events. Since our
              inception we have worked with many bride and grooms at countless
              weddings alongside our appearances at the many sporting events,
              concerts & festivals.
            </p>
          </div>

          {/* About Image */}
          <div className="flex items-center justify-center">
            <div className="group relative w-full overflow-hidden rounded-2xl border border-[#C9AC8C]/30 bg-[#181616] p-2 shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-1 hover:border-[#C9AC8C]/70 hover:shadow-[0_18px_45px_rgba(201,172,140,0.14)]">
              {/* Top accent */}
              <div className="absolute inset-x-2 top-0 z-10 h-0.5 origin-left scale-x-0 rounded-full bg-[#C9AC8C] transition-transform duration-500 group-hover:scale-x-100" />

              <div className="overflow-hidden rounded-xl">
                <Image
                  src={"/About/About.jpg"}
                  alt="About"
                  width={700}
                  height={450}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Subtle image overlay */}
              <div className="pointer-events-none absolute inset-2 rounded-xl bg-linear-to-t from-black/15 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
