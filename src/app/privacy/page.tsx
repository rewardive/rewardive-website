import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function PrivacyPolicyPage() {
  const lastUpdated = "May 30, 2026";

  return (
    <main className="min-h-screen bg-rw-bg text-rw-text">
      <Navbar />

      <div className="mx-auto max-w-[760px] px-6 pb-24 pt-16 sm:pt-20">
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
          Legal
        </p>
        <h1 className="mb-4 text-[36px] font-bold leading-[1.06] tracking-[-0.035em] text-rw-text sm:text-[48px]">
          Privacy Policy
        </h1>
        <p className="mb-10 border-b border-rw-border pb-6 text-[15px] font-medium text-rw-muted">
          Last Updated: {lastUpdated}
        </p>

        <div className="space-y-9 text-[16px] leading-[1.7] text-rw-text-2">
          <section>
            <p className="rounded-[12px] border border-rw-border bg-rw-tint px-6 py-5 text-[18px] font-semibold leading-snug text-rw-text">
              Rewardive is built with privacy as a core principle. We minimize data collection and prioritize local processing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              1. Data Collection
            </h2>
            <p>
              We do not require you to create an account to use the core features of Rewardive. We do not collect personal information such as your name, email address, phone number, or specific financial transaction details.
            </p>
            <p>
              <strong className="text-rw-text">Card Selections:</strong> When you select or add credit cards within the app, this selection data is transmitted to our servers. We use this information to provide you with the most relevant offers and to improve our recommendation engine.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              2. Local Processing
            </h2>
            <p>
              Rewardive leverages your device&apos;s capabilities to keep your data secure:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="text-rw-text">Offline Analysis:</strong> All QR code scanning and parsing happens locally on your device. The information extracted from QR codes never leaves your device.
              </li>
              <li>
                <strong className="text-rw-text">Local Matching:</strong> The initial logic to match offers with your cards is executed within the app.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              3. No Third-Party Tracking
            </h2>
            <p>
              We do not use third-party analytics (like Google Analytics) or advertising trackers within the mobile application to monitor your behavior or build a profile of your usage.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              4. Website Analytics
            </h2>
            <p>
              Our website uses basic, privacy-respecting analytics to help us understand site traffic and improve our user experience. This data is aggregated and does not identify individual users.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              5. Your Consent
            </h2>
            <p>
              By using Rewardive, you agree to this privacy policy. We are committed to transparency regarding any data we collect and will continue to prioritize your privacy as we add new features.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              6. Contact Us
            </h2>
            <p>
              If you have any questions about our privacy practices, please feel free to reach out to us:
            </p>
            <div className="rounded-[12px] border border-rw-border bg-rw-surface-soft p-6">
              <p className="font-bold text-rw-text">Privacy Team</p>
              <p className="mt-1">
                Email:{" "}
                <a
                  href="mailto:legal@rewardive.app"
                  className="font-semibold text-rw-band underline underline-offset-4 dark:text-rw-lime"
                >
                  legal@rewardive.app
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
