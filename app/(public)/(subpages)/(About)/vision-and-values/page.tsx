import SectionHeading from "@/components/public/SectionHeading";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";

const values = [
  {
    title: "Client Focused",
    description:
      "We make it our priority to understand our clients, their brand and their business so we can distil and transcend their objectives, while exceeding their expectations.",
  },
  {
    title: "Passionate",
    description:
      "We love what we do and it shows through our positive and proactive approach. We infuse everything we do with enthusiasm and professionalism and deliver it effortlessly.",
  },
  {
    title: "Collaborative",
    description:
      "A collaborative and supportive approach is a crucial element to our success as a group. Whether it is through sharing ideas, knowledge or a helping hand, we are solution driven with a collective mindset.",
  },
  {
    title: "Inspirational",
    description:
      "With the best minds in the market, we create tailored experiences that resonate well beyond the event itself.",
  },
  {
    title: "Innovate",
    description:
      "We are naturally curious and we are constantly striving to be ahead of the cultural curve. We are conduits for our clients with an energy and through innovation we excel.",
  },
];

export const metadata: Metadata = {
  title: "Vision and Values - GreenHillEvent",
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
        <SectionHeading title="Vision and Values" />

        <div className="mt-8">
          {/* Vision & Values Image */}
          <div className="group relative mx-auto my-6 max-w-6xl overflow-hidden rounded-sm border border-[#C9AC8C]/20 p-1">
            <div className="overflow-hidden">
              <Image
                src={"/About/Vision-Values.jpg"}
                alt="Vision-Values"
                width={1000}
                height={100}
                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Subtle Image Overlay */}
            <div className="pointer-events-none absolute inset-1 border border-white/10 transition-colors duration-500 group-hover:border-[#C9AC8C]/40" />
          </div>

          {/* Values */}
          <div className="mx-auto my-12 max-w-4xl py-4 sm:my-16">
            <div className="space-y-10 sm:space-y-14">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  style={{
                    animationDelay: `${index * 120}ms`,
                  }}
                  className="group relative flex flex-col items-center text-center
              animate-in fade-in slide-in-from-bottom-4
              duration-700"
                >
                  {/* Decorative Accent */}
                  <div className="mb-4 h-px w-8 bg-[#C9AC8C]/50 transition-all duration-500 ease-out group-hover:w-16 group-hover:bg-[#C9AC8C]" />

                  {/* Value Title */}
                  <h3
                    className="font-['Old_Standard_TT'] text-2xl font-semibold italic
                text-[#C9AC8C] transition-all duration-500
                group-hover:tracking-wide sm:text-3xl md:text-4xl"
                  >
                    {value.title}
                  </h3>

                  {/* Animated Underline */}
                  <div className="mt-3 h-px w-0 bg-[#C9AC8C] transition-all duration-500 ease-out group-hover:w-20" />

                  {/* Description */}
                  <p
                    className="mt-4 max-w-3xl font-['Old_Standard_TT'] text-lg
                italic leading-relaxed text-[#C9AC8C]/80
                transition-colors duration-500
                group-hover:text-[#C9AC8C]
                sm:text-xl md:text-2xl"
                  >
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
