"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import global from "@/theme/global/global.module.scss";
import styles from "./Header.module.scss";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import Image from "next/image";
import Link from "next/link";
import { BsArrowUpRight } from "react-icons/bs";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydration marker
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prev || "";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const itemBase =
    "transform transition duration-500 ease-out will-change-transform";

  const ctaButtonClasses = cn(
    "btn btn-2 hover-slide-left min-h-12",
    isHydrated ? "min-w-[120px] md:min-w-[170px]" : "min-w-[170px]"
  );

  const menuContentClasses = cn(
    "mx-auto max-w-6xl px-6",
    isHydrated
      ? "mt-[150px] pb-12 overflow-auto max-h-[calc(100%-150px)]"
      : "py-12"
  );

  return (
    <header className="w-full sticky top-0 left-0 z-[99] bg-white ">
      <div className={cn(global.container_big)}>
        <div className="flex items-center justify-between w-full gap-4 h-[100px]">
          {/* Logo */}
          <Link
            href="/"
            className={cn(
              styles.logo,
              "flex items-center z-[100] w-[201px] h-[157px] relative"
            )}
            aria-label="Go to homepage"
          >
            <Image
              src={UTILITY_CONSTANT.IMAGE.COMMON.LOGO}
              alt="Premier Schools Exhibition Logo"
              width={201}
              height={157}
              className="w-full h-full absolute object-contain top-8 left-0"
            />
          </Link>

          <button 
            className={cn(global.registerBtn, "!hidden md:!flex")}
            aria-label="Register for the exhibition"
          >
            <span className={global.icon} aria-hidden="true">
              <BsArrowUpRight className="w-6 h-6" />
            </span>
            <span className={global.label}>REGISTER NOW</span>
            <span className={global.shine} aria-hidden="true"></span>
          </button>

          {/* Hamburger (ONLY control) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            className="group relative z-[100] inline-flex items-center justify-center h-12 w-12 rounded-full border border-white/30 bg-white/70 backdrop-blur hover:bg-white transition cursor-pointer text-clr_text_primary hover:text-clr_text_primary_yellow dark:text-white md:hidden"
          >
            {/* 3 bars (Tailwind-only) */}
            <span aria-hidden className="relative block h-5 w-6">
              {/* Top bar */}
              <span
                className="
        absolute left-1/2 top-1/2 block h-[2px] w-6 -translate-x-1/2 -mt-2 rounded bg-current
        transition-all duration-300 ease-out
        group-aria-expanded:mt-0 group-aria-expanded:rotate-45
      "
              />
              {/* Middle bar */}
              <span
                className="
        absolute left-1/2 top-1/2 block h-[2px] w-6 -translate-x-1/2 rounded bg-current
        transition-all duration-300 ease-out
        group-aria-expanded:opacity-0 group-aria-expanded:scale-x-0
      "
              />
              {/* Bottom bar */}
              <span
                className="
        absolute left-1/2 top-1/2 block h-[2px] w-6 -translate-x-1/2 mt-2 rounded bg-current
        transition-all duration-300 ease-out
        group-aria-expanded:mt-0 group-aria-expanded:-rotate-45
      "
              />
            </span>

            <span className="sr-only">
              {open ? "Close navigation menu" : "Open navigation menu"}
            </span>
          </button>
        </div>
      </div>

      {/* ===== Full-screen overlay menu ===== */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        className={cn(
          "fixed inset-0 z-[98] pointer-events-none",
          open && "pointer-events-auto"
        )}
        /* removed onClick close on container */
      >
        {/* Dim backdrop (visual only now) */}
        <div
          className={cn(
            "absolute inset-0 bg-white/70 backdrop-blur-sm opacity-0 transition-opacity duration-300",
            open && "opacity-100"
          )}
          /* no click handler here */
        />

        {/* Full-screen panel with clipPath reveal */}
        <div
          className={cn(
            "absolute inset-0 bg_texture text-neutral-900",
            "transition-[clipPath] duration-500 ease-out",
            "[clipPath:circle(0%_at_100%_0)]",
            open && "[clipPath:circle(150%_at_100%_0)]"
          )}
          /* keep clicks inside without closing */
          onClick={(e) => e.stopPropagation()}
        >
          {/* Removed Close (X) button */}

          {/* Menu content */}
          <div className={menuContentClasses}>
            {/* Footer row */}
            <div
              className={cn(
                "mt-10 flex flex-wrap items-center justify-between gap-4",
                itemBase,
                !open ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
              )}
            >
              <button 
                className={global.registerBtn}
                aria-label="Register for the exhibition"
              >
                <span className={global.icon} aria-hidden="true">
                  <BsArrowUpRight />
                </span>
                <span className={global.label}>REGISTER NOW</span>
                <span className={global.shine} aria-hidden="true"></span>
              </button>
              {/* You can keep a CTA here if you like; it won't close the menu now */}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
