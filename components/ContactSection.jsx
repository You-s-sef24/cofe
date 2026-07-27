"use client";

import React, { useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(11, "Phone number must be at least 11 digits"),
  company: z.string().min(1, "Company is required"),
  msg: z.string().min(1, "Message is required"),
});

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    msg: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    const result = formSchema.safeParse(formData);

    if (!result.success) {
      const firstError =
        result.error.issues[0]?.message ?? "Please check your inputs";
      toast.error(firstError);
      return;
    }

    toast.success("Message Sent Successfully!");
    setFormData({
      name: "",
      phone: "",
      email: "",
      company: "",
      msg: "",
    });
  }

  return (
    <section id="form" className="w-full max-w-2xl mx-auto py-16 px-4">
      <div className="text-center mb-10 space-y-2">
        <h2 className="font-semibold text-4xl md:text-5xl text-blue-950 tracking-tight">
          Get in touch today
        </h2>
        <p className="text-gray-400 text-base md:text-lg">
          We will respond as soon as possible
        </p>
      </div>

      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2 text-left">
          <Label htmlFor="name" className="text-blue-950 text-base font-bold">
            Name
          </Label>
          <Input
            id="name"
            placeholder="Your name"
            className="h-12 rounded-xl border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all bg-white"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-2 text-left">
          <Label htmlFor="phone" className="text-blue-950 text-base font-bold">
            Phone
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Phone number"
            className="h-12 rounded-xl border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all bg-white"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>

        <div className="flex flex-col gap-2 text-left">
          <Label htmlFor="email" className="text-blue-950 text-base font-bold">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Email"
            className="h-12 rounded-xl border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all bg-white"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        <div className="flex flex-col gap-2 text-left">
          <Label
            htmlFor="company"
            className="text-blue-950 text-base font-bold"
          >
            Company
          </Label>
          <Input
            id="company"
            placeholder="Company name"
            className="h-12 rounded-xl border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all bg-white"
            value={formData.company}
            onChange={(e) =>
              setFormData({ ...formData, company: e.target.value })
            }
          />
        </div>

        <div className="flex flex-col gap-2 text-left">
          <Label htmlFor="msg" className="text-blue-950 text-base font-bold">
            Message
          </Label>
          <Textarea
            id="msg"
            placeholder="Please type your message here.."
            className="min-h-[180px] rounded-xl border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all bg-white resize-y"
            value={formData.msg}
            onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
          />
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            className="bg-blue-950 hover:bg-blue-900 text-white font-bold h-12 px-8 rounded-xl min-w-[180px] cursor-pointer"
          >
            Send message
          </Button>
        </div>
      </form>
    </section>
  );
}
