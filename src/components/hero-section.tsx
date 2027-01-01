"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HERO_CATEGORIES, type CardPick } from "@/lib/hero-categories";
import playStoreBadge from "./images/play-store-badge.svg";
import appStoreBadge from "./images/app-store-badge.svg";

function CardArt({
  pick,
  className,
  priority = false,
}: {
  pick: CardPick;
  className: string;
  priority?: boolean;
}) {
  const isPortrait = pick.orientation === "portrait";
  return (
    <div
      className={`overflow-hidden rounded-[14px] shadow-rw-float transition-all duration-300 ${
        isPortrait
          ? "h-[248px] w-[158px] sm:h-[272px] sm:w-[172px]"
          : "h-[168px] w-[264px] sm:h-[184px] sm:w-[290px]"
      } ${className}`}
    >
      <Image
        src={pick.image}
        alt={`${pick.name} credit card`}
        width={isPortrait ? 344 : 580}
        height={isPortrait ? 544 : 368}
        priority={priority}
        className="h-full w-full scale-[1.02] object-cover"
      />
    </div>
  );
}

export function HeroSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(HERO_CATEGORIES[0].id);
  const [pickIndex, setPickIndex] = useState(0);

  const activeCategoryIndex = HERO_CATEGORIES.findIndex((cat) => cat.id === activeCategoryId);
  const activeCategory = HERO_CATEGORIES[activeCategoryIndex] ?? HERO_CATEGORIES[0];
  const picks = activeCategory.picks;
  const safeIndex = pickIndex % picks.length;
  const currentPick = picks[safeIndex];

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setPickIndex(0);
  };

  const handleNextPick = () => {
    setPickIndex((prev) => (prev + 1) % picks.length);
  };

  const backPickOne = picks.length > 1 ? picks[(safeIndex + 1) % picks.length] : null;
  const backPickTwo = picks.length > 2 ? picks[(safeIndex + 2) % picks.length] : null;

  return (
    <section className="relative overflow-hidden bg-rw-band text-rw-on-band">
      <div className="mx-auto max-w-[1180px] px-6 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-[72px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.92fr)] lg:gap-14">
          {/* Left Column: Headline + Category Picker + Store CTAs */}
          <div className="flex flex-col items-start">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-rw-lime" aria-hidden="true" />
              <span className="text-[13px] font-medium text-rw-on-band-2">
                Now in Beta on Android &amp; iOS · Free &amp; No Ads
              </span>
            </div>

            <h1 className="text-[42px] font-bold leading-[0.98] tracking-[-0.045em] text-rw-on-band sm:text-[60px] lg:text-[72px]">
              Pick the card that pays you back.
            </h1>

            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.55] text-rw-on-band-2 sm:text-[18px]">
              We collect public offers and merchant categories across Indian banks so you see which card earns the most before you tap. What do you spend most on?
            </p>

            {/* Interactive Spend-Category Chips */}
            <div
              role="group"
              aria-label="Spend categories"
              className="mt-7 flex flex-wrap gap-x-6 gap-y-3"
            >
              {HERO_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`cursor-pointer border-b-[3px] pb-1 text-[22px] font-bold tracking-[-0.025em] transition-colors sm:text-[26px] ${
                      isActive
                        ? "border-rw-lime text-rw-lime"
                        : "border-transparent text-rw-on-band/90 hover:text-rw-on-band"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {/* Store Download Badges */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="https://play.google.com/store/apps/details?id=app.rewardive"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-90"
              >
                <Image
                  src={playStoreBadge}
                  alt="Get it on Google Play"
                  width={200}
                  height={60}
                  priority
                  unoptimized
                  className="h-[48px] w-auto sm:h-[52px]"
                />
              </Link>
              <Link
                href="https://apps.apple.com/in/app/rewardive/id6756065738"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-90"
              >
                <Image
                  src={appStoreBadge}
                  alt="Download on the App Store"
                  width={200}
                  height={60}
                  priority
                  unoptimized
                  className="h-[48px] w-auto sm:h-[52px]"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Real Card Art Fanned Stack (1-to-1 with category picks) */}
          <div className="flex flex-col items-start lg:pl-4">
            <div className="relative mb-7 flex h-[282px] w-full max-w-[390px] items-center justify-center sm:h-[304px] sm:justify-start">
              {/* Back card 2 (click brings it to front) */}
              {backPickTwo && (
                <button
                  type="button"
                  aria-label={`Show ${backPickTwo.name}`}
                  onClick={() => setPickIndex((safeIndex + 2) % picks.length)}
                  className="absolute right-0 top-3 cursor-pointer opacity-90 transition-opacity hover:opacity-100"
                >
                  <CardArt pick={backPickTwo} className="rotate-[10deg] ring-1 ring-white/20" />
                </button>
              )}

              {/* Back card 1 (click brings it to front) */}
              {backPickOne && (
                <button
                  type="button"
                  aria-label={`Show ${backPickOne.name}`}
                  onClick={handleNextPick}
                  className="absolute right-6 top-8 cursor-pointer opacity-95 transition-opacity hover:opacity-100"
                >
                  <CardArt pick={backPickOne} className="rotate-[4deg] ring-1 ring-white/20" />
                </button>
              )}

              {/* Active foreground card */}
              <div className="pointer-events-none relative z-10 sm:ml-2">
                <CardArt
                  pick={currentPick}
                  priority
                  className="-rotate-[4deg] ring-1 ring-white/25"
                />
              </div>
            </div>

            {/* Pick Metadata */}
            <div className="w-full max-w-[390px]">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[28px] font-bold leading-tight tracking-[-0.03em] text-rw-on-band">
                  {currentPick.name}
                </h2>
                <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[12px] font-medium tabular-nums text-rw-lime">
                  {safeIndex + 1} / {picks.length}
                </span>
              </div>
              <p className="mt-1 text-[15px] text-rw-on-band-2">
                Best for: {currentPick.bestFor}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[13px] font-medium text-rw-on-band-2">Rewards</p>
                  <p className="mt-0.5 font-mono text-[22px] font-bold tabular-nums text-rw-lime">
                    {currentPick.rewardRate}
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-medium text-rw-on-band-2">Note</p>
                  <p className="mt-1 text-[16px] font-bold leading-snug text-rw-on-band">
                    {currentPick.feeNote}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/#download"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-rw-lime px-6 text-[16px] font-semibold text-rw-on-bright transition-colors hover:bg-rw-lime-hover"
                >
                  Get the app
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {picks.length > 1 && (
                  <button
                    type="button"
                    onClick={handleNextPick}
                    className="cursor-pointer border-b border-rw-on-band/60 pb-0.5 text-[15px] font-medium text-rw-on-band transition-colors hover:border-rw-lime hover:text-rw-lime"
                  >
                    Show next pick
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-5 text-[13px] text-rw-on-band-2/90">
          Illustrative examples based on publicly available issuer offers. Reward rates, caps, and fees vary by bank terms.
        </p>
      </div>
    </section>
  );
}
