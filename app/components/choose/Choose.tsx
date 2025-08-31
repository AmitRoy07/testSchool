"use client";

import React from "react";
import global from "@/theme/global/global.module.scss";
import styles from "./Chosse.module.scss";
import { cn } from "@/lib/utils";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import Image from "next/image";
import { FreeMode, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import 'swiper/css/pagination';

const ChosseData = [
  {
    id: 1,
    title: "Interact Directly with School Heads ",
    description: "Get answers straight from the experts",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CHOOSSE_1,
  },
  {
    id: 2,
    title: "Compare Curriculum & Pedagogy ",
    description:
      "Understand the differences between CBSE, ICSE, IB, Cambridge, Finnish & more",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CHOOSSE_2,
  },
  {
    id: 3,
    title: "Get Exclusive Fee Structures & Offers",
    description: "Access transparent information and avail offers",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CHOOSSE_3,
  },
  {
    id: 4,
    title: "Explore Schools Offerings",
    description:
      "Preview infrastructure, co-curricular, teaching methodology and culture",
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CHOOSSE_4,
  },
];

const Choose = () => {
  return (
    <section
      className={cn(styles.Chosse_sec, global.padding_block_min, "relative")}
    >
      <div className={cn(styles.custom_container, global.container_big)}>
        <div className={cn(styles.inner_Chosse)}>
          <h2
            className={cn(
              "text-center FONTSPRING_DEMO_700 text-white",
              styles.title,
              global.head1
            )}
          >
            What Makes This Chosse a Must-Visit
          </h2>
        </div>
        <div
          className={cn(styles.Chosse_box_swiper_desktop, "!hidden md:!grid")}
        >
          {ChosseData.map((item) => (
            <div className={cn(styles.Chosse_box)} key={item.id}>
              <div className={cn(styles.Chosse_box_icon)}>
                <Image
                  src={item.icon}
                  alt={`${item.title} illustration`}
                  width={420}
                  height={406}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={cn(styles.Chosse_box_content)}>
                <h3
                  className={cn(
                    " font-open-sans font-bold",
                    styles.Chosse_box_title,
                    global.head4
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "font-open-sans font-normal mt-2",
                    global.head5,
                    styles.Chosse_box_description
                  )}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className={cn(styles.Chosse_box_swiper, "md:hidden")}>
          <Swiper
            slidesPerView={1}
            spaceBetween={16}
            loop={true}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            modules={[FreeMode, Pagination, Autoplay]}
            className="mySwiper"
            aria-label="Choose features carousel"
          >
            {ChosseData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className={cn(styles.Chosse_box)}>
                  <div className={cn(styles.Chosse_box_icon)}>
                    <Image
                      src={item.icon}
                      alt={`${item.title} illustration`}
                      width={420}
                      height={406}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={cn(styles.Chosse_box_content)}>
                    <h3
                      className={cn(
                        " font-open-sans font-bold",
                        styles.Chosse_box_title,
                        global.head4
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "font-open-sans font-normal mt-2",
                        global.head5,
                        styles.Chosse_box_description
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Choose;
