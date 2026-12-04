import React from "react";
import Image from "next/image";
import Head from "next/head";
import Navbar from "@/pages/components/Navbar";
import Footer from "@/pages/components/Footer";

export const COMPANY = {
  legalName: "NOXALGO LLP",
  brand: "NOXALGO",
  website: "https://www.noxalgo.in",
  email: "business@noxalgo.in",
  phone: "+91 7999956004",
  address: "B-190, Abhilasha Colony, Dewas Road, Ujjain, Madhya Pradesh – 456010, India",
};

export const LAST_UPDATED = "December 4, 2026";

export function Section({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-white">
        {title}
      </h2>
      <div className="bg-zinc-900 p-6 rounded-lg text-gray-300 space-y-4 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export function List({ items }) {
  return (
    <ul className="list-disc pl-6 space-y-2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function ContactBlock({ intro }) {
  return (
    <section className="mt-16 bg-zinc-900 p-8 rounded-lg">
      <h2 className="text-2xl font-semibold mb-4 text-white">Contact Us</h2>
      <p className="text-gray-300 mb-4">{intro}</p>
      <div className="text-gray-300 space-y-1">
        <p className="font-semibold">{COMPANY.legalName}</p>
        <p>Registered address: {COMPANY.address}</p>
        <p>
          Email:{" "}
          <a
            href={`mailto:${COMPANY.email}`}
            className="text-blue-400 hover:text-blue-300">
            {COMPANY.email}
          </a>
        </p>
        <p>
          Phone:{" "}
          <a
            href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
            className="text-blue-400 hover:text-blue-300">
            {COMPANY.phone}
          </a>
        </p>
      </div>
    </section>
  );
}

export default function LegalPage({ title, subtitle, intro, children }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>{`${title} | ${COMPANY.brand}`}</title>
      </Head>
      <Navbar />

      <div className="relative h-[50vh] bg-black">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/aboutbanner1.jpg"
            alt=""
            fill
            className="object-cover opacity-50"
            priority
          />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-5xl px-4">
            <div className="text-left mx-4 md:mx-20">
              <h1 className="text-4xl md:text-5xl font-semibold text-white leading-tight">
                {title}
              </h1>
              <p className="text-gray-400 mt-4 text-lg">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="mb-12">
          <p className="text-gray-400">Last updated: {LAST_UPDATED}</p>
          <p className="mt-4 text-lg text-gray-300">{intro}</p>
        </div>
        {children}
      </div>

      <Footer />
    </div>
  );
}
