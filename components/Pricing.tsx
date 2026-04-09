import Reveal from "./Reveal";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32 md:py-48 border-t border-hairline">
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <Reveal>
          <div className="label text-rust mb-10">06 — The price</div>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-8">
          <Reveal delay={120} className="md:col-span-7">
            <h2 className="font-display text-display-lg max-w-[14ch] tracking-tight mb-10">
              One number.
              <br />
              <span className="display-italic">One invoice.</span>
            </h2>
            <p className="text-paper/70 text-lg leading-relaxed max-w-[50ch] mb-8">
              Everything on this page for a flat fee. No tiers. No retainers.
              No &ldquo;phase two.&rdquo; Half up front to get on the calendar,
              half on delivery. We take a maximum of four new clients per
              month because we actually do the work ourselves.
            </p>
            <div className="label text-paper/50 border-t border-hairline pt-6">
              Current availability: accepting builds starting{" "}
              <span className="text-rust">
                {new Date(
                  new Date().setMonth(new Date().getMonth() + 1)
                ).toLocaleString("en-US", { month: "long", year: "numeric" })}
              </span>
            </div>
          </Reveal>

          <Reveal delay={240} className="md:col-span-5">
            <div className="border border-rust p-8 md:p-12 relative bg-smoke/40">
              {/* Corner marks */}
              <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-rust -translate-x-[1px] -translate-y-[1px]" />
              <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-rust translate-x-[1px] -translate-y-[1px]" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-rust -translate-x-[1px] translate-y-[1px]" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-rust translate-x-[1px] translate-y-[1px]" />

              <div className="label text-rust mb-6">The full build</div>
              <div className="flex items-start gap-3 mb-8">
                <span className="font-display text-6xl md:text-7xl leading-none tracking-tight">
                  $3,500
                </span>
                <span className="font-mono text-xs text-paper/50 mt-3">
                  USD
                  <br />
                  flat
                </span>
              </div>

              <ul className="space-y-4 mb-10 border-t border-hairline pt-6">
                {[
                  "Up to 3,000 active SKUs",
                  "14-day delivery",
                  "Every deliverable on this page",
                  "30-minute handoff call",
                  "Staging catalog included",
                  "No retainer, no upsell",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-paper/85 text-sm leading-relaxed"
                  >
                    <span className="text-rust mt-1">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a href="#inquiry" className="btn-primary w-full justify-center">
                Start a build <span>→</span>
              </a>
              <div className="label text-paper/40 mt-4 text-center">
                50% to start · 50% on delivery
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
