"use client";

import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 text-center md:grid-cols-2 md:text-left">
        <div className="flex justify-center items-center">
          <Image
            src="/logo.png"
            width={420}
            height={420}
            alt="COFE Logo"
            priority
            className="h-auto w-full max-w-[420px] object-contain"
          />
        </div>

        <div className="flex flex-col items-center md:items-start gap-6">
          <h1 className="text-3xl font-semibold tracking-tight text-blue-950 md:text-4xl lg:text-5xl leading-tight">
            Commercial Office For Export - COFE
          </h1>

          <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl">
            We export to the Gulf Cooperation Council Countries, West and
            Central Africa, and the European Union. All our products conform to
            European and international standards.
          </p>

          <div className="pt-2">
            <Button
              className="group flex items-center gap-2 rounded-xl bg-blue-950 px-7 py-6 text-base font-semibold text-white shadow-md transition-all hover:bg-blue-900 hover:shadow-lg cursor-pointer"
              onClick={() =>
                document
                  .getElementById("form")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>Get in touch</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
