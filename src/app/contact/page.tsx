import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Share a film suggestion or send a note to LUMEN." };
export default function ContactPage() {
  return <main className="w-full px-5 pt-16 sm:px-8 sm:pt-24 lg:px-12"><div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]"><div><h1 className="font-display text-5xl leading-tight sm:text-6xl">Get in touch.</h1><p className="mt-5 max-w-sm leading-8 text-[#a9a9a9]">Suggest a film or send us a note.</p></div><ContactForm /></div></main>;
}
