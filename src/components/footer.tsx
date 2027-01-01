import Link from "next/link";
import Image from "next/image";
import logo from "./images/logo.png";

const columns = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/#features" },
      { name: "How it works", href: "/#how-it-works" },
      { name: "FAQ", href: "/#faq" },
      { name: "Download", href: "/#download" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
      { name: "Copyright", href: "/copyright" },
    ],
  },
  {
    title: "Contact",
    links: [
      { name: "rewardive@gmail.com", href: "mailto:rewardive@gmail.com", external: true },
      { name: "legal@rewardive.app", href: "mailto:legal@rewardive.app", external: true },
    ],
  },
];

const socials = [
  { name: "X", href: "https://x.com/rewardive" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/rewardive" },
  { name: "Reddit", href: "https://www.reddit.com/r/rewardive/" },
  { name: "Instagram", href: "https://www.instagram.com/rewardive.app/" },
  { name: "Bluesky", href: "https://bsky.app/profile/rewardive.bsky.social" },
];

export function Footer() {
  return (
    <footer className="bg-rw-deep text-rw-footer-text">
      <div className="mx-auto max-w-[1180px] px-6 pb-10 pt-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand Column */}
          <div className="max-w-[300px]">
            <Link href="/" className="mb-3 inline-flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-[8px] border border-white/15 bg-white/10">
                <Image
                  src={logo}
                  alt="Rewardive"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-cover"
                />
              </span>
              <span className="text-lg font-bold tracking-[-0.03em]">rewardive</span>
            </Link>
            <p className="text-sm leading-[1.6] text-rw-footer-muted">
              Find the best credit card for every purchase. We collect public offers and coupons from Indian banks so you never miss a reward.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-medium text-rw-footer-text transition-colors hover:text-rw-lime"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold text-white">{col.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        className="text-sm text-rw-footer-text transition-colors hover:text-rw-lime"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-rw-footer-text transition-colors hover:text-rw-lime"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Disclaimer */}
        <div
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t pt-6 text-[13px] text-rw-footer-muted sm:flex-row sm:items-center"
          style={{ borderColor: "var(--rw-footer-border)" }}
        >
          <p className="max-w-2xl leading-relaxed">
            Rewardive is an independent platform and is not affiliated with any credit card issuer or bank. Offers and reward rates vary by issuer terms.
          </p>
          <p className="shrink-0">&copy; {new Date().getFullYear()} Rewardive. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
