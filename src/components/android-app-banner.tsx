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
      className="flex items-center gap-2.5 border-b border-rw-border bg-rw-surface-soft px-3 py-2 text-rw-text dark:border-white/10 dark:bg-[#0e151d] dark:text-white"
    >
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss app banner"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-rw-muted transition-colors hover:bg-black/5 hover:text-rw-text dark:hover:bg-white/10 dark:hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-[9px] border border-rw-border dark:border-white/15">
        <Image
          src={logo}
          alt="Rewardive"
          width={40}
          height={40}
          sizes="40px"
          className="h-10 w-10 object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-bold leading-tight">Rewardive</p>
        <p className="truncate text-[12px] leading-tight text-rw-text-2 dark:text-[#9fb0bd]">
          Free · On Google Play
        </p>
      </div>

      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-rw-band px-4 text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-rw-band-hover dark:bg-rw-lime dark:text-rw-on-bright dark:hover:bg-rw-lime-hover"
      >
        GET
      </a>
    </aside>
  );
}
