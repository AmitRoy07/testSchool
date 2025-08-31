import React from "react";
import global from "@/theme/global/global.module.scss";
import styles from "./Footer.module.scss";
import Link from "next/link";
import { SocialIconList } from "@/utilities/social.constant";
import { cn } from "@/lib/utils";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import Image from "next/image";

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <>
      <footer
        className={cn(styles.footer_sec, global.padding_block_min_02)}
      >
        <div className={`${styles.custom_container} ${global.container_big}`}>
          <div className={`${styles.inner_footer}`}>
            <div className={styles.social_icon}>
              <Link
                href="/"
                className={cn(styles.logo, "flex items-start relative")}
                aria-label="Go to homepage"
              >
                <Image
                  src={UTILITY_CONSTANT.IMAGE.COMMON.LOGO}
                  alt="Premier Schools Exhibition Logo"
                  width={141}
                  height={124}
                />
              </Link>
              <div className={cn(styles.foot_info)}>
                <div className={cn(styles.icon_box)}>
                  <div className={cn(styles.icon_box_inner, "w-full h-full")}>
                    <Image
                      src={UTILITY_CONSTANT.IMAGE.COMMON.LOCATION}
                      alt="location"
                      width={30}
                      height={30}
                    />
                  </div>
                </div>
                <div className={cn(styles.info_text)}>
                  <h3 className={cn("text-white text-xl FONTSPRING_DEMO_700")}>
                    Corporate Office:
                  </h3>
                  <p className="text-white text-sm font-normal mt-2">
                    Suite B-5, Ballygunge Park Tower, 67B Ballygunge Circular
                    Road, Kolkata - 700019
                  </p>
                </div>
              </div>
              <div className={cn(styles.foot_info)}>
                <div className={cn(styles.icon_box)}>
                  <div className={cn(styles.icon_box_inner, "w-full h-full")}>
                    <Image
                      src={UTILITY_CONSTANT.IMAGE.COMMON.LOCATION}
                      alt="location"
                      width={30}
                      height={30}
                    />
                  </div>
                </div>
                <div className={cn(styles.info_text)}>
                  <h3 className={cn("text-white text-xl FONTSPRING_DEMO_700")}>
                    Ahmedabad Office:
                  </h3>
                  <p className="text-white text-sm font-normal mt-2">
                    12/AA, Swastik Chambers, Near CU Shah College, Ashram Road,
                    Ahmedabad - 380009
                  </p>
                </div>
              </div>

              <div className={cn(styles.foot_info)}>
                <div className={cn(styles.icon_box)}>
                  <div className={cn(styles.icon_box_inner, "w-full h-full")}>
                    <Image
                      src={UTILITY_CONSTANT.IMAGE.COMMON.LOCATION}
                      alt="location"
                      width={30}
                      height={30}
                    />
                  </div>
                </div>
                <div className={cn(styles.info_text)}>
                  <h3 className={cn("text-white text-xl FONTSPRING_DEMO_700")}>
                    Call us on
                  </h3>
                  <a href="tel:9674805912" className="mt-2 !block" aria-label="Call us at 9674805912">
                    9674805912
                  </a>
                  <a href="tel:9674585012" className="mt-[2px]" aria-label="Call us at 9674585012">
                    9674585012
                  </a>
                </div>
              </div>
              <div className={cn(styles.fot)}>
                <h3 className={cn("text-white text-xl FONTSPRING_DEMO_700")}>
                  Call us on
                </h3>
                <div className={cn(styles.icon_list, 'mt-2.5')}>
                  {SocialIconList.map((item) => (
                    <Link
                      className={`${styles.icon} ${styles[item.name]}`}
                      target={item.target}
                      href={item.url}
                      key={item.ID}
                      aria-label={`Follow us on ${item.name}`}
                    >
                      <span aria-hidden="true">
                      {item.socialIcon}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div
        className={cn(
          "text-center bg-white min-h-[60px] flex items-center justify-center font-open-sans font-medium",
          styles.footer_text
        )}
      >
        Copyright © {year} | All rights reserved. Premier Schools Exhibition
      </div>
    </>
  );
};

export default Footer;
