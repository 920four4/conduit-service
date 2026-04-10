"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "How long does the full build take?",
    a: "Fourteen calendar days from the moment your data lands in our inbox. Most clients are importing to staging by day 10 and polishing by day 12. We don't start the clock until we have every file we need, so there's no surprise overruns.",
  },
  {
    q: "What data do I need to send?",
    a: "Three exports: your QuickBooks item list, your existing Shopify product export if you have one, and whatever catalog data your distributor provides. CSV, XLSX, Google Sheets — doesn't matter. If your setup is messier than that, we'll sort it out on the intro call.",
  },
  {
    q: "What if my catalog has more than 3,000 SKUs?",
    a: "The $3,500 flat fee covers catalogs up to 3,000 active SKUs. Larger catalogs are quoted individually but almost always land within a few hundred dollars of the standard rate. We'll tell you on the intro call — no surprise bills.",
  },
  {
    q: "Can you write product descriptions in our voice?",
    a: "Yes. Before the build starts, we run a 30-minute voice call where you describe how you talk to your customers: formal or casual, technical or plainspoken, serious or a little dry. Every description is written against that voice. No manufacturer boilerplate, no AI-sounding filler.",
  },
  {
    q: "What about products we source but don't stock yet?",
    a: "Those go in a separate staging catalog, also Shopify-ready. Marked as draft, priced at zero, tagged and described just like the live catalog. When you're ready to expand the product line, you activate a row at a time — no second engagement needed.",
  },
  {
    q: "Do you work with platforms other than Shopify?",
    a: "Right now we're Shopify-only. Our pipeline is tuned to Shopify's exact CSV schema, which is how we deliver in two weeks instead of two months. BigCommerce and WooCommerce are on the roadmap for 2026.",
  },
  {
    q: "Who owns the files when we're done?",
    a: "You do. Outright. We don't hold your catalog hostage behind a subscription, we don't keep a login to your store, and we don't require any ongoing relationship. You get the files, you own the files, we're done.",
  },
  {
    q: "What if I already have a Shopify store that's partially set up?",
    a: "That's the most common situation we see. We reconcile your existing catalog against your QuickBooks and distributor sources, preserve anything that's correct, and fix or rebuild everything that isn't. On import, you check 'overwrite matching handles' and the existing products get upgraded in place.",
  },
  {
    q: "How do I know you're not just a guy with ChatGPT?",
    a: "Because ChatGPT doesn't know the difference between a Wilkins 975XL3 and a Febco LF825Y, or that a 3/4\"–1\" rebuild kit needs to show up when a customer filters for either size. We've built this pipeline across real distributor catalogs with a combined 10,000+ SKUs. The intro call tells you in five minutes whether we know your industry — and whether we're the right fit.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-32 md:py-48 border-t border-hairline">
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <Reveal>
          <div className="label text-rust mb-10">07 — The questions</div>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-12">
          <Reveal delay={120} className="md:col-span-4">
            <h2 className="font-display text-display-lg tracking-tight md:sticky md:top-32">
              Questions
              <br />
              <span className="display-italic">worth asking.</span>
            </h2>
          </Reveal>

          <div className="md:col-span-8 border-t border-hairline">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 40}>
                  <div className="border-b border-hairline">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-start justify-between gap-6 py-6 md:py-8 text-left group"
                      aria-expanded={isOpen}
                    >
                      <span className="flex gap-6 items-start">
                        <span className="label text-rust pt-1.5 font-mono">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-xl md:text-2xl tracking-tight leading-snug group-hover:text-rust transition-colors duration-300">
                          {f.q}
                        </span>
                      </span>
                      <span
                        className={`font-mono text-2xl text-rust transition-transform duration-500 shrink-0 mt-0.5 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 pb-8"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pl-12 pr-6 text-paper/70 text-base md:text-lg leading-relaxed max-w-[60ch]">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
