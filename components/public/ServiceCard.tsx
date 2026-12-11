
import Link from "next/link";
import {
  FaTheaterMasks,
  FaCalendarAlt,
  FaCocktail,
  FaHandsHelping,
} from "react-icons/fa";

const serviceCards = [
  {
    icon: FaTheaterMasks,
    title: "Entertainment",
    bgColor: "#171d23",
    href: "/entertainment",
  },
  {
    icon: FaCalendarAlt,
    title: "Events",
    bgColor: "#2d3745",
    href: "/events",
  },
  {
    icon: FaCocktail,
    title: "Mobile Bar",
    bgColor: "#a87350",
    href: "/mobile-bar",
  },
  {
    icon: FaHandsHelping,
    title: "Hire",
    bgColor: "#a99a64",
    href: "/",
  },
];

const ServiceCard = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {serviceCards.map((service, index) => {
        const Icon = service.icon;

        return (
          <div key={index} className="p-2">
            <div
              style={{ backgroundColor: service.bgColor }}
              className="
                group relative isolate flex h-full flex-col
                items-center justify-between overflow-hidden
                rounded-3xl px-8 py-12 text-center
                ring-1 ring-inset ring-white/10
                shadow-[0_8px_25px_rgba(0,0,0,0.25)]
                transition-all duration-500 ease-out
                hover:-translate-y-3
                hover:ring-[#C9AC8C]/70
                hover:shadow-[0_15px_40px_rgba(201,172,140,0.18)]
              "
            >
              {/* Animated Top Accent */}
              <div
                className="
                  pointer-events-none absolute inset-x-0 top-0
                  h-0.5 origin-left scale-x-0
                  bg-[#C9AC8C]
                  transition-transform duration-500 ease-out
                  group-hover:scale-x-100
                "
              />

              {/* Subtle Lighting Effect */}
              <div
                className="
                  pointer-events-none absolute inset-0 -z-10
                  bg-linear-to-br from-white/10
                  via-transparent to-black/20
                  opacity-60 transition-opacity duration-500
                  group-hover:opacity-100
                "
              />

              {/* Icon */}
              <div
                className="
                  flex h-24 w-24 items-center justify-center
                  rounded-full bg-white/10 backdrop-blur-sm
                  ring-1 ring-inset ring-white/20
                  transition-all duration-500 ease-out
                  group-hover:scale-110 group-hover:rotate-6
                  group-hover:bg-white/15
                  group-hover:ring-[#C9AC8C]/70
                  group-hover:shadow-[0_0_25px_rgba(201,172,140,0.2)]
                "
              >
                <Icon className="text-5xl text-white sm:text-6xl" />
              </div>

              {/* Title */}
              <h2
                className="
                  mt-8 font-['Playfair_Display']
                  text-3xl text-white sm:text-4xl
                  transition-all duration-500
                  group-hover:drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]
                "
              >
                {service.title}
              </h2>

              {/* Divider */}
              <div
                className="
                  my-6 h-0.5 w-16 rounded-full bg-white/40
                  transition-all duration-500
                  group-hover:bg-[#C9AC8C]
                  group-hover:shadow-[0_0_10px_rgba(201,172,140,0.5)]
                "
              />

              {/* Button */}
              <Link
                href={service.href}
                className="
                  group/button relative isolate inline-flex
                  items-center justify-center overflow-hidden
                  rounded-full border border-white px-6 py-3
                  text-sm font-medium tracking-wider text-white animate-[shake-horizontal_3.5s_cubic-bezier(.455,.03,.515,.955)_infinite_both]
                  transition-all duration-500 ease-out
                  hover:text-black hover:shadow-lg
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-white
                "
              >
                {/* Animated Button Background */}
                <span
                  className="
                    absolute inset-0 -z-10
                    origin-left scale-x-0 bg-white
                    transition-transform duration-500 ease-out
                    group-hover/button:scale-x-100
                    group-focus-visible/button:scale-x-100
                  "
                />

                <span className="relative group-focus-visible/button:text-black">
                  SEE MORE
                </span>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ServiceCard;
