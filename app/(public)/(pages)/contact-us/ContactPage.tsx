"use client";

import ContactModal from "@/components/public/ContactModel";
import SectionHeading from "@/components/public/SectionHeading";
import React, { useState } from "react";
// import ContactModal from "@/components/public/ContactModal"; // <-- Import

const Page = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="mx-2 px-1 sm:mx-6 sm:px-4 md:mx-10 md:px-6 lg:mx-12.25 lg:px-4.75 pt-26 text-center">
        <SectionHeading title="Contact Us" />

        <div>
          <p className="mt-10 text-center font-['Old_Standard_TT'] text-[1.5rem] italic text-[#C9AC8C]">
            If you would like to get in touch with us to discuss your
            requirements for any event that you may be organising, then we will
            be more than happy to help. With many ways to contact us you can
            choose whichever method suits you best.
          </p>
        </div>

        <div className="mt-20">
          {/* Section Heading */}
          <p className="my-5 text-[1.25rem] tracking-[6px] text-[#C9AC8C]">
            OFFICE CONTACT
          </p>

        

          {/* Phone */}
          <p className="mb-1.5">
            Phone /{" "}
            <a
              href="tel:+441483497213"
              className="
        font-bold underline decoration-[#C9AC8C]/50
        underline-offset-4
        transition-all duration-300
        hover:text-[#C9AC8C]
        hover:decoration-[#C9AC8C]
      "
            >
              +44 (0)1483 497213
            </a>
          </p>

          {/* Mobile */}
          <p className="mb-1.5">
            Mobile /{" "}
            <a
              href="tel:+447595219612"
              className="
        font-bold underline decoration-[#C9AC8C]/50
        underline-offset-4
        transition-all duration-300
        hover:text-[#C9AC8C]
        hover:decoration-[#C9AC8C]
      "
            >
              +44 (0)7595 219612
            </a>
          </p>

          {/* Email */}
          <p className="mb-1.5">
            EMAIL /{" "}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@simongreenhill.com"
              target="_blank"
              rel="noopener noreferrer"
              className="
        inline-block break-all text-white
        decoration-[#C9AC8C] underline-offset-4
        transition-colors duration-300
        hover:text-[#C9AC8C] hover:underline
      "
            >
              hello@simongreenhill.com
            </a>{" "}
            /{" "}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=simon@simongreenhill.com"
              target="_blank"
              rel="noopener noreferrer"
              className="
        inline-block break-all text-white
        decoration-[#C9AC8C] underline-offset-4
        transition-colors duration-300
        hover:text-[#C9AC8C] hover:underline
      "
            >
              simon@simongreenhill.com
            </a>
          </p>

          {/* Location */}
          <p className="mb-1.5">
            IN PERSON / <span className="font-bold">London</span>
          </p>

          {/* Description */}
          <p>
            Complete our contact us form and we will aim to get back to you.
          </p>

          {/* Contact Button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="
      group relative isolate
      mt-12 mb-5 overflow-hidden
      rounded-4xl border border-[#C9AC8C]
      px-10 py-3 text-[1.25rem]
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
            CONTACT US NOW
          </button>
        </div>
      </div>

      {/* Modal */}
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Page;
