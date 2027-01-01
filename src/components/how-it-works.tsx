const steps = [
  {
    number: "01",
    title: "Scan QR Code",
    description: "Scan any UPI QR code at a merchant location — parsed locally on your device.",
  },
  {
    number: "02",
    title: "Get MCC Code",
    description: "Instantly identify the merchant category type before you pay.",
  },
  {
    number: "03",
    title: "Discover Offers",
    description: "See which of your cards gives the best rewards for that merchant category.",
  },
  {
    number: "04",
    title: "Maximize Rewards",
    description: "Pick the winning card, apply the offer, and keep more on every spend.",
  },
];

const highlights = [
  "QR parsing stays offline on your device",
  "Instant MCC merchant category check",
  "Matched against public bank offers",
  "Zero financial data or account logins",
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-rw-bg">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: Card Maven–style Editorial Highlight Document Card */}
          <div className="relative mx-auto w-full max-w-[440px] lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-2 rounded-[12px] bg-rw-tint"
            />
            <div className="relative rounded-[12px] border border-rw-border bg-white p-7 shadow-rw-card dark:bg-[#131b24] sm:p-9">
              <div className="mb-5 h-2.5 w-2/5 rounded-full bg-rw-border-strong" aria-hidden="true" />
              <div className="space-y-4">
                {highlights.map((line) => (
                  <div key={line} className="space-y-2">
                    <div className="h-2 w-4/5 rounded-full bg-rw-border" aria-hidden="true" />
                    <span className="inline-block rounded-[4px] bg-rw-lime px-3 py-1.5 text-[15px] font-bold leading-snug text-rw-on-bright sm:text-[17px]">
                      {line}
                    </span>
                    <div className="h-2 w-3/4 rounded-full bg-rw-border" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial Heading + Numbered 4-Step Flow */}
          <div>
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
              How it works
            </p>
            <h2 className="text-[32px] font-bold leading-[1.06] tracking-[-0.035em] text-rw-text sm:text-[46px] lg:text-[52px]">
              Four simple steps before you tap
            </h2>
            <p className="mt-4 max-w-[520px] text-[17px] leading-[1.6] text-rw-text-2">
              Skip the guesswork at checkout. Rewardive turns any merchant QR into a clear card recommendation in seconds.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {steps.map((step) => (
                <div key={step.number} className="border-t border-rw-border pt-4">
                  <span className="font-mono text-[13px] font-bold tabular-nums text-rw-band dark:text-rw-lime">
                    {step.number}
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.02em] text-rw-text">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.55] text-rw-text-2">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
