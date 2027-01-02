"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import logo from "./images/logo.png";

const DISMISS_KEY = "rw_android_banner_dismissed";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=app.rewardive";

export function AndroidAppBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const ua = navigator.userAgent || "";
      const isAndroid = /Android/i.test(ua);
      const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
      const dismissed = window.localStorage.getItem(DISMISS_KEY) === "1";

      if (isAndroid && !isStandalone && !dismissed) {
        setVisible(true);
      }
    } catch {
      // Ignore storage/matchMedia errors in restricted browsers
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Download Rewardive on Google Play"
      className="flex items-center gap-3 border-b border-black/10 bg-[#f2f2f7] px-4 py-2.5 text-[#000000] dark:border-white/10 dark:bg-[#141416] dark:text-white"
    >
      {/* Left: iOS-style rounded-square app icon */}
      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[11px] border border-black/10 bg-white shadow-sm dark:border-white/15">
        <Image
          src={logo}
          alt="Rewardive"
          width={44}
          height={44}
          sizes="44px"
          className="h-11 w-11 object-cover"
        />
      </div>

      {/* Middle: App title + subtitle */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium leading-[1.25] tracking-[-0.01em] text-[#000000] dark:text-white">
          Rewardive
        </p>
        <p className="mt-0.5 truncate text-[12px] leading-[1.25] text-[#6e6e73] dark:text-[#8e8e93]">
          Credit Card Rewards App
        </p>
      </div>

      {/* Right: Blue pill Get button + sub-caption */}
      <div className="flex shrink-0 flex-col items-center">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[30px] min-w-[68px] items-center justify-center rounded-full bg-[#007aff] px-4 text-[14px] font-semibold leading-none text-white transition-colors hover:bg-[#0066d6] dark:bg-[#0a84ff] dark:hover:bg-[#3395ff]"
        >
          Get
        </a>
        <span className="mt-1 text-[10px] leading-none text-[#6e6e73] dark:text-[#8e8e93]">
          Free · Play Store
        </span>
      </div>

      {/* Far Right: Circular blue close button */}
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss app banner"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.06] text-[#007aff] transition-colors hover:bg-black/[0.12] dark:bg-[#232326] dark:text-[#0a84ff] dark:hover:bg-[#2e2e32]"
      >
        <X className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
      </button>
    </aside>
  );
}
