"use client";

import React, { useState } from "react";
import global from "@/theme/global/global.module.scss";
import styles from "./Hero.module.scss";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { BsArrowUpRight } from "react-icons/bs";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

import Image from "next/image";

const heroData = [
  {
    id: 1,
    image: UTILITY_CONSTANT.IMAGE.COMMON.HERO,
  },
  {
    id: 2,
    image: UTILITY_CONSTANT.IMAGE.COMMON.HERO_2,
  },
  {
    id: 3,
    image: UTILITY_CONSTANT.IMAGE.COMMON.HERO_3,
  },
  {
    id: 4,
    image: UTILITY_CONSTANT.IMAGE.COMMON.HERO_4,
  },
  {
    id: 5,
    image: UTILITY_CONSTANT.IMAGE.COMMON.HERO_5,
  },
  {
    id: 6,
    image: UTILITY_CONSTANT.IMAGE.COMMON.HERO_6,
  },
];

const Hero = () => {
  return (
    <section className={cn(styles.hero_sec)}>
      <div className={cn(styles.custom_container, global.container_big)}>
        <div className={cn(styles.inner_hero)}>
          <div className={styles.hero_content}>
            <h1 className={cn(global.head1, styles.title)}>
              Discover Gurugram’s
            </h1>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="471"
              height="55"
              viewBox="0 0 471 55"
              fill="none"
              aria-labelledby="hero-title"
              role="img"
            >
              <title id="hero-title">Premier Schools Exhibition</title>
              <path
                d="M14.2846 43.0636V7.54617H0V0.964467H36.4779V7.54617H22.1933V43.0636H14.2846Z"
                fill="url(#paint0_linear_617_1285)"
              />
              <path
                d="M33.7473 27.9435C33.7473 18.6936 41.4107 12.1119 50.9134 12.1119C60.4773 12.1119 68.1407 18.6936 68.1407 27.9435C68.1407 37.2528 60.4773 43.7752 50.9747 43.7752C41.4107 43.7752 33.7473 37.2528 33.7473 27.9435ZM41.656 27.9435C41.656 33.5765 45.8862 37.3714 50.9747 37.3714C56.0019 37.3714 60.2321 33.5765 60.2321 27.9435C60.2321 22.3698 56.0019 18.5157 50.9747 18.5157C45.8862 18.5157 41.656 22.3698 41.656 27.9435Z"
                fill="url(#paint1_linear_617_1285)"
              />
              <path
                d="M74.3941 54.9226V12.8234H81.5057V15.0173C81.5057 16.1439 81.3831 17.0926 81.3831 17.0926H81.5057C81.5057 17.0926 84.2033 12.1119 91.5601 12.1119C100.021 12.1119 105.416 18.575 105.416 27.9435C105.416 37.5492 99.3462 43.7752 91.131 43.7752C84.9389 43.7752 82.1801 39.6246 82.1801 39.6246H82.0575C82.0575 39.6246 82.1801 40.6919 82.1801 42.2335V54.9226H74.3941ZM81.9349 28.1214C81.9349 32.8057 84.5711 37.4307 89.7209 37.4307C94.0124 37.4307 97.5683 34.0509 97.5683 28.0621C97.5683 22.3105 94.3803 18.575 89.7822 18.575C85.7359 18.575 81.9349 21.4211 81.9349 28.1214Z"
                fill="url(#paint2_linear_617_1285)"
              />
              <path
                d="M124.635 38.1422L128.681 32.272C128.681 32.272 132.789 36.5412 138.552 36.5412C143.089 36.5412 146.399 33.873 146.399 30.256C146.399 25.8089 142.169 23.7336 137.08 23.7336H134.076L132.298 19.8202L140.268 10.6888C141.985 8.73206 143.395 7.48688 143.395 7.48688V7.36828C143.395 7.36828 142.108 7.54617 139.533 7.54617H126.536V0.964467H153.143V5.76733L142.475 17.6855C148.484 18.5157 154.369 22.6663 154.369 29.9595C154.369 37.1342 148.729 43.7752 139.042 43.7752C129.785 43.7752 124.635 38.1422 124.635 38.1422Z"
                fill="url(#paint3_linear_617_1285)"
              />
              <path
                d="M176.944 43.7752C165.05 43.7752 161.188 34.0509 161.188 21.9548C161.188 9.85866 165.05 0.25293 176.944 0.25293C188.837 0.25293 192.761 9.85866 192.761 21.9548C192.761 34.0509 188.837 43.7752 176.944 43.7752ZM176.944 36.7784C182.89 36.7784 184.607 30.256 184.607 21.9548C184.607 13.7721 182.89 7.30899 176.944 7.30899C170.997 7.30899 169.28 13.7721 169.28 21.9548C169.28 30.256 170.997 36.7784 176.944 36.7784Z"
                fill="url(#paint4_linear_617_1285)"
              />
              <path
                d="M216.396 19.5832H228.37V24.7367H216.396V36.4335H211.068V24.7367H199.123V19.5832H211.068V7.77061H216.396V19.5832Z"
                fill="url(#paint5_linear_617_1285)"
              />
              <path
                d="M248.449 38.0236L252.74 32.272C252.74 32.272 257.461 36.7191 263.591 36.7191C266.902 36.7191 269.906 35.0589 269.906 31.6198C269.906 24.0894 249.368 25.3939 249.368 12.4676C249.368 5.47086 255.621 0.25293 263.959 0.25293C272.542 0.25293 276.956 4.75932 276.956 4.75932L273.523 10.9853C273.523 10.9853 269.354 7.30899 263.898 7.30899C260.22 7.30899 257.338 9.3843 257.338 12.349C257.338 19.8202 277.815 17.982 277.815 31.4419C277.815 38.1422 272.542 43.7752 263.469 43.7752C253.782 43.7752 248.449 38.0236 248.449 38.0236Z"
                fill="url(#paint6_linear_617_1285)"
              />
              <path
                d="M282.211 27.9435C282.211 19.3458 288.832 12.1119 299.193 12.1119C307.347 12.1119 311.21 16.6182 311.21 16.6182L307.776 21.7769C307.776 21.7769 304.527 18.5157 299.622 18.5157C293.86 18.5157 290.12 22.7256 290.12 27.8842C290.12 32.9836 293.921 37.3714 299.868 37.3714C305.14 37.3714 309.064 33.5172 309.064 33.5172L312.068 38.8537C312.068 38.8537 307.592 43.7752 299.193 43.7752C288.832 43.7752 282.211 36.7191 282.211 27.9435Z"
                fill="url(#paint7_linear_617_1285)"
              />
              <path
                d="M317.887 43.0636V0.964467H325.673V15.5509C325.673 17.0333 325.551 18.1006 325.551 18.1006H325.673C327.206 15.1952 331.007 12.1119 336.463 12.1119C343.391 12.1119 347.315 15.6102 347.315 23.615V43.0636H339.59V25.1567C339.59 21.4804 338.609 18.99 334.624 18.99C330.517 18.99 327.329 21.599 326.164 25.2753C325.796 26.4612 325.673 27.7656 325.673 29.1887V43.0636H317.887Z"
                fill="url(#paint8_linear_617_1285)"
              />
              <path
                d="M353.156 27.9435C353.156 18.6936 360.82 12.1119 370.322 12.1119C379.886 12.1119 387.55 18.6936 387.55 27.9435C387.55 37.2528 379.886 43.7752 370.384 43.7752C360.82 43.7752 353.156 37.2528 353.156 27.9435ZM361.065 27.9435C361.065 33.5765 365.295 37.3714 370.384 37.3714C375.411 37.3714 379.641 33.5765 379.641 27.9435C379.641 22.3698 375.411 18.5157 370.384 18.5157C365.295 18.5157 361.065 22.3698 361.065 27.9435Z"
                fill="url(#paint9_linear_617_1285)"
              />
              <path
                d="M391.473 27.9435C391.473 18.6936 399.137 12.1119 408.639 12.1119C418.203 12.1119 425.867 18.6936 425.867 27.9435C425.867 37.2528 418.203 43.7752 408.701 43.7752C399.137 43.7752 391.473 37.2528 391.473 27.9435ZM399.382 27.9435C399.382 33.5765 403.612 37.3714 408.701 37.3714C413.728 37.3714 417.958 33.5765 417.958 27.9435C417.958 22.3698 413.728 18.5157 408.701 18.5157C403.612 18.5157 399.382 22.3698 399.382 27.9435Z"
                fill="url(#paint10_linear_617_1285)"
              />
              <path
                d="M431.691 33.6358V0.964467H439.416V32.5092C439.416 35.8297 440.581 36.6598 442.604 36.6598C443.217 36.6598 443.769 36.6005 443.769 36.6005V43.1822C443.769 43.1822 442.604 43.3601 441.316 43.3601C437.025 43.3601 431.691 42.2928 431.691 33.6358Z"
                fill="url(#paint11_linear_617_1285)"
              />
              <path
                d="M446.906 39.3281L450.462 34.0509C450.462 34.0509 453.895 37.3714 458.984 37.3714C461.191 37.3714 463.091 36.4226 463.091 34.6438C463.091 30.1374 447.887 30.7304 447.887 21.006C447.887 15.3731 453.098 12.1119 459.842 12.1119C466.892 12.1119 470.326 15.5509 470.326 15.5509L467.444 21.1246C467.444 21.1246 464.563 18.5157 459.781 18.5157C457.758 18.5157 455.796 19.3458 455.796 21.2432C455.796 25.5124 471 24.9788 471 34.7031C471 39.7431 466.463 43.7752 459.045 43.7752C451.259 43.7752 446.906 39.3281 446.906 39.3281Z"
                fill="url(#paint12_linear_617_1285)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint1_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint2_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint3_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint4_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint5_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint6_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint7_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint8_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint9_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint10_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint11_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
                <linearGradient
                  id="paint12_linear_617_1285"
                  x1="236.362"
                  y1="-23.6428"
                  x2="236.362"
                  y2="65.2991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFCC81" />
                  <stop offset="1" stopColor="#E9C79F" />
                </linearGradient>
              </defs>
            </svg>
            <h3
              className={cn(
                global.head2,
                styles.subtitle,
                "FONTSPRING_DEMO_500 uppercase"
              )}
            >
              All In One Place
            </h3>

            <div className={styles.chip}>
              <div className={cn(styles.chip_box)}>
                <div className={cn("w-full px-4")}>
                  <div className={styles.chip_box_title}>Apparel House,</div>
                  <div className={styles.chip_box_subtitle}>
                    Sec 44, Gurugram
                  </div>
                </div>
                <div className="md:w-[1px] md:h-[58px]  w-full h-[1px] bg-[#3F186A]"></div>
                <div className={cn("w-full px-4")}>
                  <div className={styles.chip_box_title}>2-3 August 2025</div>
                  <div className={styles.chip_box_subtitle}>
                    Sat-Sun | 10AM - 6PM
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={cn('flex gap-9', styles.hero_image_container)}>
            <div className={styles.hero_image}>
              <Swiper
                direction="vertical"
                slidesPerView={"auto"}
                spaceBetween={30}
                autoplay={{
                  delay: 0,
                  disableOnInteraction: false,
                }}
                speed={2000}
                loop
                modules={[Autoplay]}
                className="h-[702px]"
                aria-label="Hero image carousel 1"
              >
                {heroData.map((item) => (
                  <SwiperSlide key={item.id} className="w-full !h-[442px]">
                    <Image
                      src={item.image}
                      alt={`Exhibition showcase image ${item.id}`}
                      width={202}
                      height={442}
                      className="rounded-[100px] h-[442px] w-[202px] object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className={styles.hero_image}>
              <Swiper
                direction="vertical"
                slidesPerView={"auto"}
                spaceBetween={30}
                autoplay={{
                  delay: 0,
                  disableOnInteraction: false,
                  reverseDirection: true,
                }}
                speed={2000}
                loop
                modules={[Autoplay]}
                className="h-[702px]"
                aria-label="Hero image carousel 2"
              >
                {heroData.map((item) => (
                  <SwiperSlide key={item.id} className="w-full !h-[442px]">
                    <Image
                      src={item.image}
                      alt={`Exhibition showcase image ${item.id}`}
                      width={202}
                      height={442}
                      className="rounded-[100px] h-[442px] w-[202px] object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className={styles.hero_image}>
              <Swiper
                direction="vertical"
                slidesPerView={"auto"}
                spaceBetween={30}
                autoplay={{
                  delay: 0,
                  disableOnInteraction: false,
                }}
                speed={2000}
                loop
                modules={[Autoplay]}
                className="h-[702px]"
                aria-label="Hero image carousel 3"
              >
                {heroData.map((item) => (
                  <SwiperSlide key={item.id} className="w-full !h-[442px]">
                    <Image
                      src={item.image}
                      alt={`Exhibition showcase image ${item.id}`}
                      width={202}
                      height={442}
                      className="rounded-[100px] h-[442px] w-[202px] object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          <div className={styles.enquireForm}>
            <h2 id="enquire-form-title" className={styles.formTitle}>Enquire Now</h2>

            <form className={styles.form} aria-labelledby="enquire-form-title">
              <div className={styles.inputGroup}>
                <Input
                  type="text"
                  placeholder="Parent's Name"
                  className={styles.formInput}
                  id="parent-name"
                  name="parentName"
                  aria-required="true"
                />
              </div>

              <div className={styles.inputGroup}>
                <Input
                  type="tel"
                  placeholder="Phone number"
                  className={styles.formInput}
                  id="phone-number"
                  name="phoneNumber"
                  aria-required="true"
                />
              </div>

              <div className={styles.inputGroup}>
                <textarea
                  placeholder="Which grade are you looking for?"
                  className={cn(styles.formInput, "!h-[100px] resize-none")}
                  id="grade"
                  name="grade"
                  aria-required="true"
                ></textarea>
              </div>

              <div className={styles.buttonGroup}>
                <button 
                  type="submit" 
                  className={cn(global.whiteBtn)}
                  aria-label="Submit enquiry form"
                >
                  <span className={global.icon} aria-hidden="true">
                    <BsArrowUpRight className="w-6 h-6" />
                  </span>
                  <span className={cn(global.label, "uppercase")}>Submit</span>
                  <span className={global.shine} aria-hidden="true"></span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
