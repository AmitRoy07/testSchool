import { cn } from "@/lib/utils";
import React from "react";
import global from "@/theme/global/global.module.scss";
import styles from "./Appointments.module.scss";
import Image from "next/image";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import { BsArrowUpRight } from "react-icons/bs";

const Appointments = () => {
  return (
    <section className={cn(styles.appointments_sec, "relative")}>
      <div className={cn(styles.custom_container, global.container_big)}>
        <div className={cn(styles.inner_appointments)}>
          <div
            className={cn(
              styles.appointments_content,
              global.padding_block_min
            )}
          >
            <i className={cn(styles.sub_title, global.head2)}>Exciting Opportunities for Parents!</i>
            <h2 className={cn(styles.title, global.extra3)}>Pre-schedule Your
            School Appointments</h2>
            <i className={cn(styles.sub_title, global.head2)}>To Avoid Rush</i>
            <button 
              className={cn(global.registerBtn, "mt-10")}
              aria-label="Pre-schedule school appointments"
            >
                <span className={global.icon} aria-hidden="true">
                  <BsArrowUpRight />
                </span>
                <span className={global.label}>PRE-SCHEDULE NOW</span>
                <span className={global.shine} aria-hidden="true"></span>
              </button>
          </div>
          <div className={cn(styles.help_content_box, "pointer-events-none")}>
            <Image
              src={UTILITY_CONSTANT.IMAGE.COMMON.APPOINTMENTS_1}
              alt="School appointment scheduling illustration"
              width={1174}
              height={725}
              className=""
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointments;
