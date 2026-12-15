"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const EntertaimentEvents = () => {
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/categories/public");
        if (!res.ok) {
          throw new Error("Failed to fetch categories");
        }
        const data = await res.json();

        if (data.success) {
          const categoryCards = data.category.map((item: any) => ({
            id: item.id,
            title: item.category_name,
            image: item.image,
            text: item.description,
            slug: item.slug,
            has_details: item.has_details,
          }));

          setCards(categoryCards);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);
  if (loading) {
    return (
      <div className="min-h-screen bg-[#686868] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-5 rounded-full border-4 border-[#C9AC8C]/30 border-t-[#C9AC8C] animate-spin" />

          <p className="text-[#C9AC8C] text-xl italic font-['Old_Standard_TT']">
            Loading entertainment...
          </p>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="text-center ">
        <div className="bg-[#686868]  py-6">
          <div className="mx-4 md:mx-8 lg:mx-16.25  px-4 md:px-6.75 py-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className={`group w-full h-110 perspective-[1000px] ${
                    cards.length % 2 !== 0 && index === cards.length - 1
                      ? "lg:col-span-2 lg:max-w-[50%] lg:mx-auto"
                      : ""
                  }`}
                >
                  <div
                    className={`relative min-h-105 w-full transform-3d transition-transform duration-700 ${
                      flippedCard === index ? "transform-[rotateY(180deg)]" : ""
                    } ${canHover ? "group-hover:transform-[rotateY(180deg)]" : ""}`}
                  >
                    {/* Front */}
                    <div className="absolute shadow-lg rounded-lg shadow-[#454545] inset-0 backface-hidden">
                      <Image
                        src={
                          card.image?.startsWith("http")
                            ? card.image
                            : `/api/uploads/${card.image?.replace(/^\/?categories\//, "categories/")}`
                        }
                        fill
                        alt={`Event ${index + 1}`}
                        className="object-cover object-left rounded-lg brightness-35"
                      />
                    </div>
                    <div className="absolute backface-hidden top-1/2 left-1/2 z-10 w-[90%] -translate-x-1/2 -translate-y-1/2">
                      <h3
                        className="
                          text-center
                          font-['Playfair_Display']
                          text-xl
                          font-bold
                          leading-tight
                          text-white
                          sm:text-2xl
                          md:text-3xl
                          lg:text-4xl
                          xl:text-5xl
                        "
                      >
                        {card.title}
                      </h3>

                      <hr className="mx-auto my-2 mb-6 w-20 rounded-full border-2 border-[#C9AC8C] sm:mt-2" />
                      {!canHover && (
                        <button
                          type="button"
                          onClick={() => setFlippedCard(index)}
                          className="mx-auto mt-4 block rounded-full border border-[#C9AC8C] px-6 py-3 text-[#C9AC8C]"
                        >
                          READ MORE
                        </button>
                      )}
                    </div>

                    {/* Back */}
                    <div
                      className=" absolute inset-0 shadow-lg shadow-[#454545] flex  flex-col justify-between bg-black text-white p-2 rounded-lg 
                          transform-[rotateY(180deg)] backface-hidden "
                    >
                      <p className="md:text-xl pt-0 mt-0 lg:pt-5 lg:mt-5 text-[20.4px] italic font-['Poppins'] text-[#C9AC8C] leading-relaxed">
                        {card.text}
                      </p>

                      {card.has_details === 1 && (
                        <Link
                          href={`/entertainment/${card.slug}`}
                          className="self-center"
                        >
                          <button
                            className="px-6 py-3 border mb-6 border-[#C9AC8C] rounded-full text-[#C9AC8C]  hover:bg-[#C9AC8C]
                                    hover:text-black animate-[shake-horizontal_3.5s_cubic-bezier(.455,.03,.515,.955)_infinite_both]"
                          >
                            FIND OUT MORE
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-16.25 px-6.75 text-2xl italic font-['Old_Standard_TT']">
            <p className="text-[#C9AC8C]">
              As well as providing entertainment solutions we can also provide
              refreshments.
              <span className="text-white">The Greenhill Bars </span>, a fleet
              of beautifully restored rice horseboxes, are our modern and
              stylish mobile bar solutions. With drink menus featuring extensive
              gin collections, prosecco and champagne, they really are the
              perfect addition to any event.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default EntertaimentEvents;
