"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does Rewardive find credit card offers?",
    answer:
      "Rewardive collects publicly available offers and coupons from bank websites and card networks. You can also scan UPI QR codes to identify the merchant category and see which of your cards gives the best rewards for that purchase.",
  },
  {
    question: "Does Rewardive access my financial data?",
    answer:
      "No. Rewardive does not access, store, or process any financial data. We do not provide financial services. We simply aggregate publicly available coupons and offer information to help you pick the right card.",
  },
  {
    question: "Which banks and cards do you track offers for?",
    answer:
      "We collect offers from 20+ major banks including HDFC, ICICI, SBI, Axis, and Amex, covering Visa, Mastercard, and RuPay networks. We are constantly expanding the list of banks we track.",
  },
  {
    question: "Is the app free to use?",
    answer:
      "Yes, the core features of Rewardive, including offer discovery and UPI scanning, are completely free for users. We may introduce premium features for advanced analytics in the future.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-rw-bg">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:py-24">
        <div className="mb-10 max-w-[680px]">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
            FAQ
          </p>
          <h2 className="text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-rw-text sm:text-[44px]">
            Common questions
          </h2>
        </div>

        {/* Clean Editorial Ledger Accordion */}
        <div className="border-t border-rw-border">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="border-b border-rw-border">
                <button
                  type="button"
                  id={`faq-button-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors hover:text-rw-band dark:hover:text-rw-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rw-band dark:focus-visible:outline-rw-lime"
                >
                  <span className="text-[19px] font-bold tracking-[-0.015em] text-rw-text sm:text-[21px]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-rw-text-2 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-rw-band dark:text-rw-lime" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="max-w-[780px] pb-6 text-[16px] leading-[1.65] text-rw-text-2"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
