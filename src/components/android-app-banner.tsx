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
      className="flex items-center gap-2.5 border-b border-black/10 bg-[#f2f2f7] px-3.5 py-1.5 text-[#000000] dark:border-white/10 dark:bg-[#141416] dark:text-white"
    >
      {/* Left: Compact iOS-style rounded-square app icon */}
      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-[9px] border border-black/10 bg-white shadow-sm dark:border-white/15">
        <Image
          src={logo}
          alt="Rewardive"
          width={36}
          height={36}
          sizes="36px"
          className="h-9 w-9 object-cover"
        />
      </div>

      {/* Middle: App title + subtitle */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-medium leading-[1.15] tracking-[-0.01em] text-[#000000] dark:text-white">
          Rewardive
        </p>
        <p className="mt-0.5 truncate text-[11px] leading-[1.15] text-[#6e6e73] dark:text-[#8e8e93]">
          Credit Card Rewards App
        </p>
      </div>

      {/* Right: Compact blue pill Get button + sub-caption */}
      <div className="flex shrink-0 flex-col items-center">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[26px] min-w-[58px] items-center justify-center rounded-full bg-[#007aff] px-3.5 text-[13px] font-semibold leading-none text-white transition-colors hover:bg-[#0066d6] dark:bg-[#0a84ff] dark:hover:bg-[#3395ff]"
        >
          Get
        </a>
        <span className="mt-0.5 text-[9.5px] leading-none text-[#6e6e73] dark:text-[#8e8e93]">
          Free · Play Store
        </span>
      </div>

      {/* Far Right: Compact circular blue close button */}
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss app banner"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/[0.06] text-[#007aff] transition-colors hover:bg-black/[0.12] dark:bg-[#232326] dark:text-[#0a84ff] dark:hover:bg-[#2e2e32]"
      >
        <X className="h-3.5 w-3.5 stroke-[2.25]" aria-hidden="true" />
      </button>
    </aside>
  );
}
