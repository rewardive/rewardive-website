import Link from "next/link";
import Image from "next/image";
import playStoreBadge from "./images/play-store-badge.svg";
import appStoreBadge from "./images/app-store-badge.svg";

export function CTASection() {
  return (
    <section id="download" className="bg-rw-lime text-rw-on-bright">
      <div className="mx-auto max-w-[1180px] px-6 py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <h2 className="text-[36px] font-bold leading-[1.02] tracking-[-0.04em] text-rw-on-bright sm:text-[50px] lg:text-[58px]">
              Know which card to use before your next bill
            </h2>
            <p className="mt-4 text-[17px] font-medium text-rw-on-bright/85">
              Currently in Beta. 100% free. No ads. Questions?{" "}
              <a
                href="mailto:rewardive@gmail.com"
                className="font-bold underline decoration-rw-on-bright/40 underline-offset-4 transition-colors hover:decoration-rw-on-bright"
              >
                rewardive@gmail.com
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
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
                unoptimized
                className="h-[52px] w-auto"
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
                unoptimized
                className="h-[52px] w-auto"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
