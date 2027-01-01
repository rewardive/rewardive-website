import Image from "next/image";

import visaLogo from "@/components/images/banks/visa.svg";
import mastercardLogo from "@/components/images/banks/mastercard.svg";
import rupayLogo from "@/components/images/banks/rupay.svg";
import amexLogo from "@/components/images/banks/amex.svg";
import hdfcLogo from "@/components/images/banks/hdfc.svg";
import iciciLogo from "@/components/images/banks/icici.svg";
import axisLogo from "@/components/images/banks/axis.svg";
import kotakLogo from "@/components/images/banks/kotak.svg";
import sbiLogo from "@/components/images/banks/sbi.svg";
import pnbLogo from "@/components/images/banks/pnb.svg";
import bobLogo from "@/components/images/banks/bob.png";
import canaraLogo from "@/components/images/banks/canara.svg";
import unionbankLogo from "@/components/images/banks/unionbank.svg";
import indusindLogo from "@/components/images/banks/indusind.svg";
import yesbankLogo from "@/components/images/banks/yesbank.svg";
import idfcLogo from "@/components/images/banks/idfc.svg";
import federalLogo from "@/components/images/banks/federal.svg";
import rblLogo from "@/components/images/banks/rbl.svg";
import standardcharteredLogo from "@/components/images/banks/standardchartered.svg";

const networks = [
  { name: "Visa", logo: visaLogo },
  { name: "Mastercard", logo: mastercardLogo },
  { name: "RuPay", logo: rupayLogo },
  { name: "American Express", logo: amexLogo },
];

const banks = [
  { name: "HDFC Bank", logo: hdfcLogo },
  { name: "ICICI Bank", logo: iciciLogo },
  { name: "SBI", logo: sbiLogo },
  { name: "Axis Bank", logo: axisLogo },
  { name: "Kotak", logo: kotakLogo },
  { name: "IndusInd", logo: indusindLogo },
  { name: "Yes Bank", logo: yesbankLogo },
  { name: "IDFC First", logo: idfcLogo },
  { name: "PNB", logo: pnbLogo },
  { name: "Bank of Baroda", logo: bobLogo },
  { name: "Canara Bank", logo: canaraLogo },
  { name: "Union Bank", logo: unionbankLogo },
  { name: "Federal Bank", logo: federalLogo },
  { name: "RBL Bank", logo: rblLogo },
  { name: "Standard Chartered", logo: standardcharteredLogo },
];

export function SupportedBanks() {
  return (
    <section className="border-y border-rw-border bg-rw-surface-soft">
      <div className="mx-auto max-w-[1180px] px-6 py-16 sm:py-20">
        {/* Header */}
        <div className="mb-10 max-w-[680px]">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-rw-band dark:text-rw-lime">
            Coverage
          </p>
          <h2 className="text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-rw-text sm:text-[42px]">
            Offers tracked across major banks and networks
          </h2>
        </div>

        {/* Card Networks — clean soft-mist tile backing in dark mode */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {networks.map((network) => (
            <div
              key={network.name}
              className="flex h-16 items-center justify-center rounded-[10px] border border-black/10 bg-white px-5 py-3 shadow-sm dark:border-white/10 dark:bg-[#e8edf2]"
            >
              <Image
                src={network.logo}
                alt={network.name}
                width={120}
                height={60}
                sizes="120px"
                className="h-9 w-auto object-contain"
              />
            </div>
          ))}
        </div>

        {/* Major Indian Banks — clean soft-mist tile backing in dark mode */}
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {banks.map((bank) => (
            <div
              key={bank.name}
              className="flex h-14 items-center justify-center rounded-[10px] border border-black/10 bg-white px-3 py-2.5 shadow-sm dark:border-white/10 dark:bg-[#e8edf2]"
            >
              <Image
                src={bank.logo}
                alt={bank.name}
                width={80}
                height={40}
                sizes="80px"
                className="h-8 w-auto object-contain dark:mix-blend-multiply"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
