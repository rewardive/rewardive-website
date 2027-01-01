import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function CopyrightPage() {
  const lastUpdated = "December 28, 2024";

  return (
    <main className="min-h-screen bg-rw-bg text-rw-text">
      <Navbar />

      <div className="mx-auto max-w-[760px] px-6 pb-24 pt-16 sm:pt-20">
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
          Legal
        </p>
        <h1 className="mb-4 text-[36px] font-bold leading-[1.06] tracking-[-0.035em] text-rw-text sm:text-[48px]">
          Copyright Information
        </h1>
        <p className="mb-10 border-b border-rw-border pb-6 text-[15px] font-medium text-rw-muted">
          Effective Date: {lastUpdated}
        </p>

        <div className="space-y-9 text-[16px] leading-[1.7] text-rw-text-2">
          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              1. Ownership of Content
            </h2>
            <p>
              The Rewardive website, mobile application, and all content included therein, such as text, graphics, logos, images, audio clips, video clips, digital downloads, data compilations, and software (collectively, the &quot;Content&quot;), are the property of Rewardive or its content suppliers and are protected by United States and international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
            </p>
            <p>
              The compilation of all Content on Rewardive is the exclusive property of Rewardive and is protected by copyright laws. All software used on Rewardive is the property of Rewardive or its software suppliers and is protected by copyright laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              2. Trademarks
            </h2>
            <p>
              The name &quot;Rewardive,&quot; the Rewardive logo, and any other Rewardive product or service names, logos, or slogans that may appear on the website or application are trademarks of Rewardive and may not be copied, imitated, or used, in whole or in part, without the prior written permission of Rewardive.
            </p>
            <p>
              All other trademarks, registered trademarks, product names, and company names or logos mentioned on Rewardive are the property of their respective owners. Reference to any products, services, processes, or other information, by name, trademark, manufacturer, supplier, or otherwise, does not constitute or imply endorsement, sponsorship, or recommendation by Rewardive.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              3. Permitted Use
            </h2>
            <p>
              Rewardive grants you a limited, non-exclusive, non-transferable, and revocable license to access and use the Content for your personal, non-commercial purposes only, in accordance with our{" "}
              <Link
                href="/terms"
                className="font-semibold text-rw-band underline underline-offset-4 dark:text-rw-lime"
              >
                Terms of Service
              </Link>
              . This license does not include:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Any resale or commercial use of the Content;</li>
              <li>The collection and use of any product listings, descriptions, or prices;</li>
              <li>Any derivative use of the Content;</li>
              <li>Any downloading or copying of account information for the benefit of another merchant;</li>
              <li>Any use of data mining, robots, or similar data gathering and extraction tools.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              4. Prohibited Use
            </h2>
            <p>You may not:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Reproduce, duplicate, copy, sell, resell, visit, or otherwise exploit Rewardive or any portion of Rewardive for any commercial purpose without express written consent of Rewardive;
              </li>
              <li>
                Frame or utilize framing techniques to enclose any trademark, logo, or other proprietary information of Rewardive without express written consent;
              </li>
              <li>
                Use any meta tags or any other &quot;hidden text&quot; utilizing Rewardive&apos;s name or trademarks without the express written consent of Rewardive.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              5. Copyright Infringement Claims
            </h2>
            <p>
              Rewardive respects the intellectual property of others. If you believe that your work has been copied in a way that constitutes copyright infringement, please contact us at:
            </p>
            <div className="rounded-[12px] border border-rw-border bg-rw-surface-soft p-6">
              <p className="font-bold text-rw-text">Legal Department</p>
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

          <section className="space-y-3">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-rw-text">
              6. Modifications
            </h2>
            <p>
              Rewardive reserves the right to modify this Copyright Information at any time. Any changes will be effective immediately upon posting to the website or application. Your continued use of Rewardive following the posting of changes will constitute your acceptance of such changes.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
