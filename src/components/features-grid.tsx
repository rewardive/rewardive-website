import Image from "next/image";
import { Bell, Check, QrCode, Search, Sparkles, Ticket } from "lucide-react";
import hsbcLivePlusImg from "@/components/images/cards/hsbc-live-plus.webp";
import amazonPayIciciImg from "@/components/images/cards/amazon-pay-icici.webp";

export function FeaturesGrid() {
  return (
    <section id="features" className="bg-rw-bg">
      {/* Section Heading */}
      <div className="mx-auto max-w-[1180px] px-6 pb-10 pt-8 sm:pb-12">
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
          Features
        </p>
        <h2 className="max-w-[780px] text-[32px] font-bold leading-[1.06] tracking-[-0.035em] text-rw-text sm:text-[48px] lg:text-[54px]">
          Free tools for the moment you&rsquo;re paying
        </h2>
      </div>

      {/* Seamless Flush 3×2 Color-Blocked Grid */}
      <div className="grid w-full grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-3">
        {/* Tile 1: Electric Lime — Bank-Specific Offers */}
        <article className="flex min-h-[300px] flex-col justify-between bg-rw-lime px-8 py-9 text-rw-on-bright sm:min-h-[340px] sm:px-10">
          <div>
            <h3 className="text-[26px] font-bold tracking-[-0.03em]">Bank-Specific Offers</h3>
            <p className="mt-2 max-w-[320px] text-[15px] leading-[1.5] text-rw-on-bright/85">
              Browse collected offers and coupons from HDFC, ICICI, SBI, Axis, and 50+ more banks.
            </p>
          </div>
          <div className="mt-8 flex flex-col items-start gap-2.5">
            <span className="rounded-full bg-white px-4 py-2 text-[14px] font-bold text-rw-on-bright shadow-sm">
              Paying at Swiggy
            </span>
            <span className="ml-auto rounded-full bg-rw-deep px-4 py-2 font-mono text-[13px] font-bold text-white">
              Swiggy HDFC · 10%
            </span>
          </div>
        </article>

        {/* Tile 2: Deep Pine — UPI QR MCC Scanner */}
        <article className="flex min-h-[300px] flex-col justify-between bg-rw-deep px-8 py-9 text-white sm:min-h-[340px] sm:px-10">
          <div>
            <h3 className="text-[26px] font-bold tracking-[-0.03em]">UPI QR MCC Scanner</h3>
            <p className="mt-2 max-w-[320px] text-[15px] leading-[1.5] text-rw-footer-text">
              Scan any shop&rsquo;s QR code offline to spot its merchant category before you pay.
            </p>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-wider text-rw-footer-muted">
                Detected MCC
              </p>
              <p className="mt-1 font-mono text-[32px] font-bold tabular-nums leading-none text-rw-gold">
                5411
              </p>
              <p className="mt-1 text-[13px] text-rw-footer-text">Grocery Stores</p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rw-gold text-rw-on-bright">
              <QrCode className="h-8 w-8 stroke-[2.2]" aria-hidden="true" />
            </div>
          </div>
        </article>

        {/* Tile 3: Coral — Vouchers & Discounts */}
        <article className="flex min-h-[300px] flex-col justify-between bg-rw-coral px-8 py-9 text-rw-on-bright sm:min-h-[340px] sm:px-10">
          <div>
            <h3 className="text-[26px] font-bold tracking-[-0.03em]">Vouchers &amp; Discounts</h3>
            <p className="mt-2 max-w-[320px] text-[15px] leading-[1.5] text-rw-on-bright/85">
              Track 1,000+ active gift vouchers and instant card deals in one place.
            </p>
          </div>
          <div className="mt-8 flex items-center justify-between rounded-[12px] bg-white px-5 py-4 text-rw-on-bright shadow-sm">
            <div>
              <p className="text-[12px] font-medium text-rw-on-bright/70">Active Voucher</p>
              <p className="text-[17px] font-bold leading-snug">Up to 15% off dining</p>
            </div>
            <div className="flex flex-col items-center border-l-2 border-dashed border-rw-on-bright/20 pl-4">
              <Ticket className="h-5 w-5" aria-hidden="true" />
              <span className="mt-1 text-[11px] font-bold uppercase tracking-wide">Deal</span>
            </div>
          </div>
        </article>

        {/* Tile 4: Soft Green Tint — Compare Rewards */}
        <article className="flex min-h-[300px] flex-col justify-between bg-rw-tint px-8 py-9 text-rw-text sm:min-h-[340px] sm:px-10">
          <div>
            <h3 className="text-[26px] font-bold tracking-[-0.03em]">Compare Rewards</h3>
            <p className="mt-2 max-w-[320px] text-[15px] leading-[1.5] text-rw-text-2">
              Stack cards side by side for any merchant so the real winner stands out.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 items-end gap-5">
            <div>
              <div className="mb-3 h-[112px] w-[72px] overflow-hidden rounded-[8px] shadow-md">
                <Image
                  src={hsbcLivePlusImg}
                  alt="HSBC Live+ card"
                  width={144}
                  height={224}
                  className="h-full w-full scale-[1.03] object-cover"
                />
              </div>
              <p className="text-[13px] font-medium text-rw-text-2">HSBC Live+</p>
              <p className="font-mono text-[20px] font-bold tabular-nums leading-tight text-rw-band dark:text-rw-lime">
                10%
              </p>
              <p className="text-[12px] text-rw-muted">Groceries</p>
            </div>
            <div>
              <div className="mb-3 h-[92px] w-[146px] max-w-full overflow-hidden rounded-[8px] shadow-md">
                <Image
                  src={amazonPayIciciImg}
                  alt="Amazon Pay ICICI card"
                  width={292}
                  height={184}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-[13px] font-medium text-rw-text-2">Amazon Pay ICICI</p>
              <p className="font-mono text-[20px] font-bold tabular-nums leading-tight text-rw-text">
                1%
              </p>
              <p className="text-[12px] text-rw-muted">Offline grocery</p>
            </div>
          </div>
        </article>

        {/* Tile 5: Gold — Real-Time Offer Alerts */}
        <article className="flex min-h-[300px] flex-col justify-between bg-rw-gold px-8 py-9 text-rw-on-bright sm:min-h-[340px] sm:px-10">
          <div>
            <h3 className="text-[26px] font-bold tracking-[-0.03em]">Real-Time Updates</h3>
            <p className="mt-2 max-w-[320px] text-[15px] leading-[1.5] text-rw-on-bright/85">
              Know quickly when fresh coupons and bank promotions match your card types.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3 rounded-[12px] bg-rw-on-bright/10 px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rw-on-bright text-rw-gold">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[14px] font-bold leading-tight">New offer matched</p>
              <p className="text-[13px] text-rw-on-bright/80">10K+ live deals monitored</p>
            </div>
          </div>
        </article>

        {/* Tile 6: Forest Green — AI-Powered Search */}
        <article className="flex min-h-[300px] flex-col justify-between bg-rw-band px-8 py-9 text-white sm:min-h-[340px] sm:px-10">
          <div>
            <h3 className="text-[26px] font-bold tracking-[-0.03em]">AI-Powered Search</h3>
            <p className="mt-2 max-w-[320px] text-[15px] leading-[1.5] text-rw-on-band-2">
              Type where you&rsquo;re shopping and get ranked card picks from public offer data.
            </p>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] font-medium text-white">
              <Search className="h-4 w-4 text-rw-lime" aria-hidden="true" />
              <span>&ldquo;Best card for flights&rdquo;</span>
            </div>
            <div className="relative flex h-14 w-20 shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 h-11 w-14 -rotate-6 rounded-[8px] bg-rw-coral"
              />
              <span className="relative flex h-11 w-14 rotate-6 items-center justify-center rounded-[8px] bg-rw-lime text-rw-on-bright shadow-md">
                <Check className="h-6 w-6 stroke-[3]" aria-hidden="true" />
              </span>
              <Sparkles
                className="absolute -right-1 -top-1 h-4 w-4 text-rw-gold"
                aria-hidden="true"
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
