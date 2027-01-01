import type { StaticImageData } from "next/image";

import hsbcLivePlusImg from "@/components/images/cards/hsbc-live-plus.webp";
import hsbcRupayCashbackImg from "@/components/images/cards/hsbc-rupay-cashback.webp";
import hdfcSwiggyImg from "@/components/images/cards/hdfc-swiggy.webp";
import federalScapiaImg from "@/components/images/cards/federal-scapia.webp";
import hdfcRegaliaGoldImg from "@/components/images/cards/hdfc-regalia-gold.webp";
import sbiCashbackImg from "@/components/images/cards/sbi-cashback.webp";
import amazonPayIciciImg from "@/components/images/cards/amazon-pay-icici.webp";
import yesKiwiImg from "@/components/images/cards/yes-kiwi.webp";
import tataNeuInfinityImg from "@/components/images/cards/tata-neu-infinity.webp";
import rblIndianOilXtraImg from "@/components/images/cards/rbl-indianoil-xtra.webp";
import sbiBpclOctaneImg from "@/components/images/cards/sbi-bpcl-octane.webp";
import hdfcIndianOilImg from "@/components/images/cards/hdfc-indianoil.webp";
import hdfcMillenniaImg from "@/components/images/cards/hdfc-millennia.webp";
import hdfcInfiniaImg from "@/components/images/cards/hdfc-infinia.webp";
import axisAceImg from "@/components/images/cards/axis-ace.webp";

export interface CardPick {
  name: string;
  issuer: string;
  bestFor: string;
  rewardRate: string;
  feeNote: string;
  badge: string;
  image: StaticImageData;
  orientation: "portrait" | "landscape";
}

export interface SpendCategory {
  id: string;
  label: string;
  picks: CardPick[];
}

export const HERO_CATEGORIES: SpendCategory[] = [
  {
    id: "groceries",
    label: "Groceries",
    picks: [
      {
        name: "HSBC Live+",
        issuer: "HSBC",
        bestFor: "Supermarkets & dining cashback",
        rewardRate: "10%",
        feeNote: "~₹250 saved on ₹2,500",
        badge: "Illustrative pick",
        image: hsbcLivePlusImg,
        orientation: "portrait",
      },
      {
        name: "Swiggy HDFC",
        issuer: "HDFC Bank",
        bestFor: "Instamart groceries & dining",
        rewardRate: "10%",
        feeNote: "₹500 + GST annual fee",
        badge: "Illustrative pick",
        image: hdfcSwiggyImg,
        orientation: "landscape",
      },
      {
        name: "Tata Neu Infinity",
        issuer: "HDFC Bank",
        bestFor: "BigBasket & Tata Neu spends",
        rewardRate: "up to 5%",
        feeNote: "₹1,499 + GST annual fee",
        badge: "Illustrative pick",
        image: tataNeuInfinityImg,
        orientation: "portrait",
      },
    ],
  },
  {
    id: "travel",
    label: "Travel",
    picks: [
      {
        name: "Scapia Federal",
        issuer: "Federal Bank",
        bestFor: "Zero forex & domestic lounges",
        rewardRate: "2% to 4%",
        feeNote: "Lifetime free",
        badge: "Illustrative pick",
        image: federalScapiaImg,
        orientation: "portrait",
      },
      {
        name: "HDFC Regalia Gold",
        issuer: "HDFC Bank",
        bestFor: "Flights, hotels & SmartBuy",
        rewardRate: "up to 6.5%",
        feeNote: "₹2,500 + GST annual fee",
        badge: "Illustrative pick",
        image: hdfcRegaliaGoldImg,
        orientation: "landscape",
      },
      {
        name: "HDFC Infinia Metal",
        issuer: "HDFC Bank",
        bestFor: "Accelerated SmartBuy travel",
        rewardRate: "up to 16.5%",
        feeNote: "Invite-only metal card",
        badge: "Illustrative pick",
        image: hdfcInfiniaImg,
        orientation: "landscape",
      },
    ],
  },
  {
    id: "cashback",
    label: "Cashback",
    picks: [
      {
        name: "SBI Cashback",
        issuer: "SBI Card",
        bestFor: "Flat online spends across merchants",
        rewardRate: "5%",
        feeNote: "₹999 + GST annual fee",
        badge: "Illustrative pick",
        image: sbiCashbackImg,
        orientation: "portrait",
      },
      {
        name: "Amazon Pay ICICI",
        issuer: "ICICI Bank",
        bestFor: "Amazon Prime shopping",
        rewardRate: "5%",
        feeNote: "Lifetime free",
        badge: "Illustrative pick",
        image: amazonPayIciciImg,
        orientation: "landscape",
      },
      {
        name: "HDFC Millennia",
        issuer: "HDFC Bank",
        bestFor: "Top online merchant partners",
        rewardRate: "5%",
        feeNote: "₹1,000 + GST annual fee",
        badge: "Illustrative pick",
        image: hdfcMillenniaImg,
        orientation: "landscape",
      },
    ],
  },
  {
    id: "dining",
    label: "Dining",
    picks: [
      {
        name: "Swiggy HDFC",
        issuer: "HDFC Bank",
        bestFor: "Food delivery & Dineout",
        rewardRate: "10%",
        feeNote: "₹500 + GST annual fee",
        badge: "Illustrative pick",
        image: hdfcSwiggyImg,
        orientation: "landscape",
      },
      {
        name: "HSBC Live+",
        issuer: "HSBC",
        bestFor: "Restaurants & cafes offline",
        rewardRate: "10%",
        feeNote: "₹999 + GST annual fee",
        badge: "Illustrative pick",
        image: hsbcLivePlusImg,
        orientation: "portrait",
      },
      {
        name: "HDFC Regalia Gold",
        issuer: "HDFC Bank",
        bestFor: "Fine dining & milestone vouchers",
        rewardRate: "up to 5%",
        feeNote: "₹2,500 + GST annual fee",
        badge: "Illustrative pick",
        image: hdfcRegaliaGoldImg,
        orientation: "landscape",
      },
    ],
  },
  {
    id: "upi",
    label: "UPI",
    picks: [
      {
        name: "Kiwi RuPay",
        issuer: "Yes Bank",
        bestFor: "Scan & pay merchant UPI rewards",
        rewardRate: "2% to 5%",
        feeNote: "Lifetime free",
        badge: "Illustrative pick",
        image: yesKiwiImg,
        orientation: "landscape",
      },
      {
        name: "Tata Neu Infinity",
        issuer: "HDFC Bank",
        bestFor: "UPI & Tata ecosystem spends",
        rewardRate: "1.5% to 5%",
        feeNote: "₹1,499 + GST annual fee",
        badge: "Illustrative pick",
        image: tataNeuInfinityImg,
        orientation: "portrait",
      },
      {
        name: "HSBC RuPay Cashback",
        issuer: "HSBC",
        bestFor: "Everyday RuPay UPI rewards",
        rewardRate: "up to 10%",
        feeNote: "Issuer caps apply",
        badge: "Illustrative pick",
        image: hsbcRupayCashbackImg,
        orientation: "portrait",
      },
    ],
  },
  {
    id: "fuel",
    label: "Fuel",
    picks: [
      {
        name: "IndianOil RBL XTRA",
        issuer: "RBL Bank",
        bestFor: "IndianOil fuel & surcharge waiver",
        rewardRate: "up to 7.5%",
        feeNote: "₹1,500 + GST annual fee",
        badge: "Illustrative pick",
        image: rblIndianOilXtraImg,
        orientation: "portrait",
      },
      {
        name: "SBI BPCL Octane",
        issuer: "SBI Card",
        bestFor: "BPCL fuel pumps",
        rewardRate: "up to 6.25%",
        feeNote: "₹1,499 + GST annual fee",
        badge: "Illustrative pick",
        image: sbiBpclOctaneImg,
        orientation: "landscape",
      },
      {
        name: "IndianOil HDFC",
        issuer: "HDFC Bank",
        bestFor: "IndianOil stations & essentials",
        rewardRate: "up to 5%",
        feeNote: "₹500 + GST annual fee",
        badge: "Illustrative pick",
        image: hdfcIndianOilImg,
        orientation: "landscape",
      },
    ],
  },
  {
    id: "shopping",
    label: "Shopping",
    picks: [
      {
        name: "HDFC Millennia",
        issuer: "HDFC Bank",
        bestFor: "Online vouchers & marketplaces",
        rewardRate: "5%",
        feeNote: "₹1,000 + GST annual fee",
        badge: "Illustrative pick",
        image: hdfcMillenniaImg,
        orientation: "landscape",
      },
      {
        name: "HDFC Infinia Metal",
        issuer: "HDFC Bank",
        bestFor: "Accelerated SmartBuy vouchers",
        rewardRate: "up to 16.5%",
        feeNote: "Invite-only metal card",
        badge: "Illustrative pick",
        image: hdfcInfiniaImg,
        orientation: "landscape",
      },
      {
        name: "Amazon Pay ICICI",
        issuer: "ICICI Bank",
        bestFor: "Amazon Prime shopping",
        rewardRate: "5%",
        feeNote: "Lifetime free",
        badge: "Illustrative pick",
        image: amazonPayIciciImg,
        orientation: "landscape",
      },
    ],
  },
  {
    id: "bills",
    label: "Bills",
    picks: [
      {
        name: "Axis Ace",
        issuer: "Axis Bank",
        bestFor: "Google Pay utility bills",
        rewardRate: "5%",
        feeNote: "₹499 + GST annual fee",
        badge: "Illustrative pick",
        image: axisAceImg,
        orientation: "landscape",
      },
      {
        name: "Tata Neu Infinity",
        issuer: "HDFC Bank",
        bestFor: "Tata Neu utility bill payments",
        rewardRate: "up to 5%",
        feeNote: "₹1,499 + GST annual fee",
        badge: "Illustrative pick",
        image: tataNeuInfinityImg,
        orientation: "portrait",
      },
      {
        name: "SBI Cashback",
        issuer: "SBI Card",
        bestFor: "Eligible online spends",
        rewardRate: "5%",
        feeNote: "₹999 + GST annual fee",
        badge: "Illustrative pick",
        image: sbiCashbackImg,
        orientation: "portrait",
      },
    ],
  },
];
