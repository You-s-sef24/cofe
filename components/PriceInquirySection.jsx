"use client";
import React, { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

const emailSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

export default function PriceInquirySection({
  categoryName = "this category",
}) {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const result = emailSchema.safeParse({ email });

    if (!result.success) {
      const firstError =
        result.error.issues[0]?.message ?? "Please check your input";
      toast.error(firstError);
      return;
    }

    toast.success("Quote request sent!");
    setEmail("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-4"
    >
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full flex-1 bg-white rounded-full px-6 py-4 text-base text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-950/20"
      />

      <button
        type="submit"
        className="w-auto bg-blue-950 hover:bg-blue-900 text-white font-bold px-8 py-4 rounded-full transition-all cursor-pointer whitespace-nowrap"
      >
        Ask about pricing
      </button>
    </form>
  );
}
