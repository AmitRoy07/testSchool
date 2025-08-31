import React from "react";
import global from "@/theme/global/global.module.scss";
import styles from "./Trusted.module.scss";
import { cn } from "@/lib/utils";
import { TRUSTED_ICON_left, TRUSTED_ICON_right } from "@/utilities/svgConstant";

const Trusted = () => {
  return (
    <div className={cn(styles.trusted_sec, global.padding_block)}>
      <div className={cn(styles.custom_container, global.container_big)}>
        <div
          className={cn(
            styles.inner_trusted,
            "flex align-center justify-center gap-10 max-[1199px]:flex-wrap"
          )}
        >
          <div
            className={cn(
              styles.trusted_box,
              "w-[250px] md:w-[308px] flex items-center gap-2 text-center justify-between [&>svg]:shrink-0 relative"
            )}
            role="region"
            aria-label="Trust statistics"
          >
            <TRUSTED_ICON_left aria-hidden="true"/>
            <p
              className={cn(
                global.head3,
                "flex-1 absolute inset-0 m-auto h-fit w-full px-14"
              )}
            >
              Trusted by
              <strong className="block">1 Million+ </strong>
              Parents
            </p>
            <TRUSTED_ICON_right aria-hidden="true"/>
            
          </div>

          <div
            className={cn(
              styles.trusted_box,
              "w-[250px] md:w-[308px] flex items-center gap-2 text-center justify-between [&>svg]:shrink-0 relative"
            )}
            role="region"
            aria-label="Legacy statistics"
          >
           <TRUSTED_ICON_left aria-hidden="true"/>
            <p
              className={cn(
                global.head3,
                "flex-1 absolute inset-0 m-auto h-fit w-full px-14"
              )}
            >
              <strong className="block">22+ </strong>
              <strong className="block">Years</strong>
              of Legacy
            </p>
            <TRUSTED_ICON_right aria-hidden="true"/>
          </div>

          <div
            className={cn(
              styles.trusted_box,
              "w-[250px] md:w-[308px] flex items-center gap-2 text-center justify-between [&>svg]:shrink-0 relative"
            )}
            role="region"
            aria-label="School participation statistics"
          >
           <TRUSTED_ICON_left aria-hidden="true"/>
            <p
              className={cn(
                global.head3,
                "flex-1 absolute inset-0 m-auto h-fit w-full px-14"
              )}
            >
              <strong className="block">500+ 
              </strong>
              Participating Schools
            </p>
            <TRUSTED_ICON_right aria-hidden="true"/>
          </div>

          <div
            className={cn(
              styles.trusted_box,
              "w-[250px] md:w-[308px] flex items-center gap-2 text-center justify-between [&>svg]:shrink-0 relative"
            )}
            role="region"
            aria-label="Global presence statistics"
          >
           <TRUSTED_ICON_left aria-hidden="true"/>
            <p
              className={cn(
                global.head3,
                "flex-1 absolute inset-0 m-auto h-fit w-full px-14"
              )}
            >
              <strong className="block">17 Cities  
              </strong>
              Across the Globe
            </p>
            <TRUSTED_ICON_right aria-hidden="true"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trusted;
