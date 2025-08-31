"use client";
import global from "@/theme/global/global.module.scss";
import styles from "./Clients.module.scss";
import { cn } from "@/lib/utils";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

const ClientsData = [
  {
    id: 1,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_1,
  },
  {
    id: 2,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_2,
  },
  {
    id: 3,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_3,
  },
  {
    id: 4,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_4,
  },
  {
    id: 5,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_5,
  },
  {
    id: 6,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_6,
  },{
    id: 7,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_1,
  },
  {
    id: 8,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_2,
  },
  {
    id: 9,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_3,
  },
  {
    id: 10,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_4,
  },
  {
    id: 11,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_5,
  },
  {
    id: 12,
    icon: UTILITY_CONSTANT.IMAGE.COMMON.CLIENTS_6,
  },
];

const Clients = () => {
  return (
    <section
      className={cn(styles.Clients_sec, global.padding_block_min, "relative")}
    >
      <div className={cn(styles.custom_container, global.container_big)}>
        <div className={cn(styles.inner_Clients)}>
          <h2
            className={cn(
              "text-center FONTSPRING_DEMO_700",
              styles.title,
              global.head1
            )}
          >
            Participating Schools
          </h2>
        </div>
      </div>
      <div className={cn(styles.Clients_box_swiper, "relative")}>
        <Swiper
          slidesPerView={8}
          spaceBetween={30}
          autoplay={{
            delay: 0,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
            },
            640: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 6,
            },
          }}
          speed={2000}
          loop
          modules={[Autoplay]}
          aria-label="Participating schools carousel"
          onSwiper={(swiper) => {
            // attach manual hover listeners
            swiper.el.addEventListener("mouseenter", () => {
              swiper.autoplay.stop(); // completely stop
            });
            swiper.el.addEventListener("mouseleave", () => {
              swiper.autoplay.start(); // restart if you want
            });
          }}
        >
          {[...ClientsData, ...ClientsData].map((item, index) => (
            <SwiperSlide key={`first-${item.id}-${index}`}>
              <div
                className={cn(styles.Clients_box)}
              >
                <div className={cn(styles.Clients_box_icon)}>
                  <Image 
                    src={item.icon} 
                    alt={`School logo ${item.id}`} 
                    width={192} 
                    height={99} 
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className={cn(styles.Clients_box_swiper, "relative")}>
        <Swiper
          slidesPerView={8}
          spaceBetween={30}
          autoplay={{
            delay: 0,
            reverseDirection: true,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
            },
            640: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 6,
            },
          }}
          speed={2000}
          loop
          modules={[Autoplay]}
          aria-label="Participating schools carousel - reverse direction"
          onSwiper={(swiper) => {
            // attach manual hover listeners
            swiper.el.addEventListener("mouseenter", () => {
              swiper.autoplay.stop(); // completely stop
            });
            swiper.el.addEventListener("mouseleave", () => {
              swiper.autoplay.start(); // restart if you want
            });
          }}
        >
          {[...ClientsData, ...ClientsData].map((item, index) => (
            <SwiperSlide key={`second-${item.id}-${index}`}>
              <div
                className={cn(styles.Clients_box)}
              >
                <div className={cn(styles.Clients_box_icon)}>
                  <Image 
                    src={item.icon} 
                    alt={`School logo ${item.id}`} 
                    width={192} 
                    height={99} 
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Clients;
