"use client";

import React, { useEffect, useRef } from "react";
import global from "@/theme/global/global.module.scss";
import styles from "./Exhibition.module.scss";
import { cn } from "@/lib/utils";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import Image from "next/image";
import { FreeMode, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";

const exhibitionData = [
  {
    id: 1,
    title: "Interact Directly with School Heads ",
    description: "Get answers straight from the experts",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.EXH1,
  },
  {
    id: 2,
    title: "Compare Curriculum & Pedagogy ",
    description:
      "Understand the differences between CBSE, ICSE, IB, Cambridge, Finnish & more",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.EXH2,
  },
  {
    id: 3,
    title: "Get Exclusive Fee Structures & Offers",
    description: "Access transparent information and avail offers",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.EXH3,
  },
  {
    id: 4,
    title: "Explore Schools Offerings",
    description:
      "Preview infrastructure, co-curricular, teaching methodology and culture",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.EXH4,
  },
  {
    id: 5,
    title: "On-the-Spot Admissions & Counselling",
    description: "Save time with instant applications and expert guidance",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.EXH5,
  },
];

const Exhibition = () => {
  const swiperRef = useRef<any>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Function to adjust card heights
  const adjustCardHeights = () => {
    if (cardRefs.current.length === 0) return;

    // Reset heights to auto to get natural heights
    cardRefs.current.forEach((card) => {
      if (card) {
        card.style.height = "auto";
      }
    });

    // Find the tallest card
    let maxHeight = 0;
    cardRefs.current.forEach((card) => {
      if (card) {
        const height = card.offsetHeight;
        maxHeight = Math.max(maxHeight, height);
      }
    });

    // Set all cards to the tallest height
    cardRefs.current.forEach((card) => {
      if (card) {
        card.style.height = `${maxHeight}px`;
      }
    });
  };

  // Effect to handle initial height adjustment and window resize
  useEffect(() => {
    const handleResize = () => {
      // Small delay to ensure DOM is updated
      setTimeout(adjustCardHeights, 100);
    };

    // Initial adjustment
    handleResize();

    // Add resize listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Effect to adjust heights when Swiper is ready
  useEffect(() => {
    if (swiperRef.current) {
      const swiper = swiperRef.current.swiper;
      if (swiper) {
        swiper.on("init", adjustCardHeights);
        swiper.on("resize", adjustCardHeights);
      }
    }
  }, []);

  return (
    <section
      className={cn(
        styles.exhibition_sec,
        global.padding_block_min,
        "relative"
      )}
    >
      <div className={cn(styles.custom_container, global.container_big)}>
        <div className={cn(styles.inner_exhibition)}>
          <h2
            className={cn(
              "text-center FONTSPRING_DEMO_700 text-white",
              styles.title,
              global.head1
            )}
          >
            What Makes This Exhibition a Must-Visit
          </h2>
        </div>
      </div>
        <div className={cn(styles.exhibition_box_swiper, "relative")}>
          <Swiper
            ref={swiperRef}
            slidesPerView={"auto"}
            loop={true}
            spaceBetween={16}
            freeMode={true}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            modules={[FreeMode, Navigation]}
            className="mySwiper"
            aria-label="Exhibition features carousel"
            onSwiper={(swiper) => {
              // Adjust heights after Swiper is initialized
              setTimeout(adjustCardHeights, 100);
            }}
          >
                         {[...exhibitionData, ...exhibitionData].map((item, index) => (
               <SwiperSlide key={`${item.id}-${index}`}>
                <div
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={cn(
                    styles.exhibition_box,
                    "bg-clr_light_purple_200"
                  )}
                >
                  <div className={cn(styles.exhibition_box_icon)}>
                    <Image src={item.icon} alt={`${item.title} icon`} width={80} height={80} />
                  </div>
                  <div className={cn(styles.exhibition_box_content)}>
                    <h3
                      className={cn(
                        " font-open-sans font-bold",
                        styles.exhibition_box_title,
                        global.head3_1
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "font-open-sans font-normal mt-2",
                        global.head4,
                        styles.exhibition_box_description
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 absolute -bottom-[110px] left-0 right-0 mx-auto">
            <button 
              className="swiper-button-prev-custom text-white hover:!text-clr_text_primary z-10 w-16 h-16 hover:!bg-white rounded-full !border-2 !border-white flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer"
              aria-label="Previous slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="21"
                viewBox="0 0 28 21"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0.6182 9.11652L9.3682 0.366515C9.60395 0.138818 9.91971 0.0128242 10.2475 0.0156723C10.5752 0.0185203 10.8887 0.149982 11.1205 0.381742C11.3522 0.613502 11.4837 0.927017 11.4865 1.25476C11.4894 1.58251 11.3634 1.89826 11.1357 2.13401L4.51945 8.75027H26.502C26.8335 8.75027 27.1514 8.88196 27.3858 9.11638C27.6203 9.3508 27.752 9.66874 27.752 10.0003C27.752 10.3318 27.6203 10.6497 27.3858 10.8841C27.1514 11.1186 26.8335 11.2503 26.502 11.2503H4.51945L11.1357 17.8665C11.2551 17.9818 11.3503 18.1198 11.4158 18.2723C11.4813 18.4248 11.5158 18.5888 11.5173 18.7548C11.5187 18.9207 11.4871 19.0853 11.4242 19.239C11.3614 19.3926 11.2686 19.5321 11.1512 19.6495C11.0338 19.7669 10.8943 19.8597 10.7406 19.9225C10.587 19.9854 10.4224 20.017 10.2565 20.0156C10.0905 20.0141 9.92645 19.9797 9.77395 19.9141C9.62144 19.8486 9.48351 19.7534 9.3682 19.634L0.6182 10.884C0.383862 10.6496 0.252218 10.3317 0.252218 10.0003C0.252218 9.66881 0.383862 9.35092 0.6182 9.11652Z"
                  fill="currentColor"
                />
              </svg>
            </button>

            <button 
              className="swiper-button-next-custom text-white hover:!text-clr_text_primary z-10 w-16 h-16 hover:!bg-white rounded-full !border-2 !border-white flex items-center justify-center  hover:scale-110 transition-all duration-300 cursor-pointer"
              aria-label="Next slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="31"
                height="30"
                viewBox="0 0 31 30"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M28.8818 14.1165L20.1318 5.36652C19.896 5.13882 19.5803 5.01282 19.2525 5.01567C18.9248 5.01852 18.6113 5.14998 18.3795 5.38174C18.1478 5.6135 18.0163 5.92702 18.0135 6.25476C18.0106 6.58251 18.1366 6.89826 18.3643 7.13401L24.9805 13.7503H2.99805C2.66653 13.7503 2.34858 13.882 2.11416 14.1164C1.87974 14.3508 1.74805 14.6687 1.74805 15.0003C1.74805 15.3318 1.87974 15.6497 2.11416 15.8841C2.34858 16.1186 2.66653 16.2503 2.99805 16.2503H24.9805L18.3643 22.8665C18.2449 22.9818 18.1497 23.1198 18.0842 23.2723C18.0187 23.4248 17.9842 23.5888 17.9827 23.7548C17.9813 23.9207 18.0129 24.0853 18.0758 24.239C18.1386 24.3926 18.2314 24.5321 18.3488 24.6495C18.4662 24.7669 18.6057 24.8597 18.7594 24.9225C18.913 24.9854 19.0776 25.017 19.2435 25.0156C19.4095 25.0141 19.5735 24.9797 19.7261 24.9141C19.8786 24.8486 20.0165 24.7534 20.1318 24.634L28.8818 15.884C29.1161 15.6496 29.2478 15.3317 29.2478 15.0003C29.2478 14.6688 29.1161 14.3509 28.8818 14.1165Z"
                  fill="url(#paint0_linear_624_1013)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_624_1013"
                    x1="15.4979"
                    y1="25.0156"
                    x2="15.4979"
                    y2="5.01562"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="currentColor" />
                    <stop offset="1" stopColor="currentColor" />
                  </linearGradient>
                </defs>
              </svg>
            </button>
          </div>
        </div>
      <div className={cn("w-full absolute bottom-0 left-0 right-0")}>
        <Image src={UTILITY_CONSTANT.IMAGE.COMMON.BG_1} alt="Background decoration" width={1920} height={185} className="w-full h-full object-cover" />
      </div>
    </section>
  );
};
 
export default Exhibition;
