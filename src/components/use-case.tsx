export function UseCase() {
  return (
    <section className="bg-rw-bg">
      <div className="mx-auto max-w-[1180px] px-6 py-16 sm:py-24">
        {/* Editorial Heading Row */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[700px]">
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
              Real example · ₹2,500 DMart checkout
            </p>
            <h2 className="text-[32px] font-bold leading-[1.06] tracking-[-0.035em] text-rw-text sm:text-[48px] lg:text-[54px]">
              Same cart. Right card saves 10× more.
            </h2>
          </div>
          <p className="max-w-[260px] text-[15px] leading-[1.5] text-rw-text-2">
            Rewardive tells you which card to pull out — before you tap.
          </p>
        </div>

        {/* High-Contrast Horizontal Ledger Comparison Rows */}
        <div className="border-t border-rw-border">
          {/* Winning Row */}
          <div className="grid grid-cols-1 items-center gap-4 border-b border-rw-border py-7 sm:grid-cols-[220px_1fr_auto] sm:gap-8 sm:py-9">
            <div>
              <p className="font-mono text-[40px] font-bold tabular-nums leading-none tracking-[-0.04em] text-rw-band dark:text-rw-lime sm:text-[48px]">
                ₹250
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-rw-text-2">
                saved on ₹2,500 bill
              </p>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-rw-text sm:text-[24px]">
                  HSBC Live+
                </h3>
                <span className="rounded-full bg-rw-lime px-3 py-0.5 text-[12px] font-bold text-rw-on-bright">
                  Best pick
                </span>
              </div>
              <p className="mt-1 text-[16px] text-rw-text-2">
                10% cashback on groceries &amp; supermarkets at DMart (subject to monthly cap).
              </p>
            </div>
            <div className="font-mono text-[20px] font-bold tabular-nums text-rw-band dark:text-rw-lime sm:text-right">
              10%
            </div>
          </div>

          {/* Baseline Row */}
          <div className="grid grid-cols-1 items-center gap-4 border-b border-rw-border py-7 sm:grid-cols-[220px_1fr_auto] sm:gap-8 sm:py-9">
            <div>
              <p className="font-mono text-[40px] font-bold tabular-nums leading-none tracking-[-0.04em] text-rw-muted sm:text-[48px]">
                ₹25
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-rw-muted">
                saved on ₹2,500 bill
              </p>
            </div>
            <div>
              <h3 className="text-[22px] font-bold tracking-[-0.02em] text-rw-text-2 sm:text-[24px]">
                Amazon Pay ICICI
              </h3>
              <p className="mt-1 text-[16px] text-rw-muted">
                Standard 1% cashback on offline grocery purchases outside Amazon.
              </p>
            </div>
            <div className="font-mono text-[20px] font-bold tabular-nums text-rw-muted sm:text-right">
              1%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
