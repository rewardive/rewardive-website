import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function TermsOfServicePage() {
  const lastUpdated = "May 30, 2026";

  return (
    <main className="min-h-screen bg-rw-bg text-rw-text">
      <Navbar />

      <div className="mx-auto max-w-[760px] px-6 pb-24 pt-16 sm:pt-20">
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
          Legal
        </p>
        <h1 className="mb-4 text-[36px] font-bold leading-[1.06] tracking-[-0.035em] text-rw-text sm:text-[48px]">
          Terms of Service
        </h1>
        <p className="mb-10 border-b border-rw-border pb-6 text-[15px] font-medium text-rw-muted">
          Last Updated: {lastUpdated}
        </p>

        <div className="space-y-9 text-[16px] leading-[1.7] text-rw-text-2">
          <section>
            <p className="rounded-[12px] border border-rw-border bg-rw-tint px-6 py-5 text-[17px] font-medium leading-snug text-rw-text">
              By using Rewardive, you agree to these Terms of Service. Please read them carefully.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              1. Description of Service
            </h2>
            <p>
              Rewardive is a utility application designed to help users identify credit card offers and rewards. The service includes offer tracking, coupon collection, and UPI QR code scanning to recommend the best card for specific transactions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              2. Data and Privacy
            </h2>
            <p>
              Rewardive is designed to provide recommendations while respecting your privacy.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="text-rw-text">Local Processing:</strong> QR code analysis and core recommendation logic are executed locally on your device.
              </li>
              <li>
                <strong className="text-rw-text">Card Selections:</strong> Information about your credit card selections is transmitted to our servers to provide and improve our recommendation services.
              </li>
              <li>
                <strong className="text-rw-text">Anonymity:</strong> We do not require account creation for core features, and we aim to minimize the collection of personally identifiable information.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              3. No Financial Advice
            </h2>
            <p>
              The information and recommendations provided by Rewardive are for informational purposes only.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="text-rw-text">Not Financial Advice:</strong> Rewardive does not provide financial, investment, or legal advice.
              </li>
              <li>
                <strong className="text-rw-text">Accuracy of Offers:</strong> While we strive to provide up-to-date information, credit card offers, terms, and reward rates change frequently. We do not guarantee the accuracy, completeness, or validity of any third-party offers displayed.
              </li>
              <li>
                <strong className="text-rw-text">User Responsibility:</strong> You are responsible for verifying the specific terms of any offer or transaction with your bank or the merchant before proceeding.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              4. Use of the App
            </h2>
            <p>You agree to use Rewardive only for lawful purposes. You may not:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Attempt to decompile or reverse engineer the application.</li>
              <li>Use any automated system to scrape data from the website or application.</li>
              <li>Interfere with the security-related features of the service.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              5. Disclaimer of Warranties
            </h2>
            <p>
              REWARDIVE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              6. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, Rewardive shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data or other intangible losses.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              7. Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these terms at any time. We will notify users of any changes by updating the &quot;Last Updated&quot; date at the top of this page. Your continued use of Rewardive after such changes constitutes your acceptance of the new terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              8. Contact Us
            </h2>
            <p>If you have any questions about these Terms, please contact us at:</p>
            <div className="rounded-[12px] border border-rw-border bg-rw-surface-soft p-6">
              <p className="font-bold text-rw-text">Legal Team</p>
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
