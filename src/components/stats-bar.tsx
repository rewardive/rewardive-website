export function StatsBar() {
  const stats = [
    { value: "500+", label: "Spending Categories" },
    { value: "10K+", label: "Active Deals" },
    { value: "50+", label: "Banks Tracked" },
    { value: "100%", label: "Free & No Ads" },
  ];

  return (
    <section className="border-b border-rw-border bg-rw-bg">
      <div className="mx-auto max-w-[1180px] px-6 py-10 sm:py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-mono text-[32px] font-bold tabular-nums leading-none tracking-[-0.04em] text-rw-band dark:text-rw-lime sm:text-[38px]">
                {stat.value}
              </span>
              <span className="text-[14px] font-medium text-rw-text-2">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
