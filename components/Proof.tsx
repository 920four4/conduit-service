import Reveal from "./Reveal";
import CountUp from "./CountUp";

export default function Proof() {
  return (
    <section id="proof" className="relative py-32 md:py-48 border-t border-hairline">
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <Reveal>
          <div className="label text-rust mb-10">04 — The receipts</div>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="font-display text-display-lg max-w-[24ch] mb-20 tracking-tight">
            A waterworks distributor in California.
            <br />
            <span className="display-italic text-paper/60">
              Fourteen days, start to finish.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <div className="text-paper/70 text-lg max-w-[58ch] leading-relaxed mb-20">
            <p className="mb-6">
              The client came to us with three exports: a QuickBooks list with
              1,685 active SKUs, a half-populated Shopify with 300 products,
              and a distributor catalog of 3,785 items with 357 descriptions
              filled in. Their store had been live for eleven months and had
              generated zero organic search traffic.
            </p>
            <p>
              We handed back a single drop-in Shopify CSV with every SKU
              reconciled, titled, described, tagged, and categorized. Import
              was a single click. Staging catalog was built for the remaining
              distributor products they hadn&apos;t stocked yet.
            </p>
          </div>
        </Reveal>

        {/* Metric grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 border-t border-hairline pt-16 mb-24">
          <Metric value={1685} label="SKUs reconciled" />
          <Metric value={1551} label="Descriptions written" />
          <Metric value={12} label="Category filters built" />
          <Metric value={14} label="Days to delivery" />
        </div>

        {/* Before / After visual */}
        <Reveal>
          <div className="border border-hairline">
            <div className="grid md:grid-cols-2">
              {/* BEFORE */}
              <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-hairline bg-smoke/40">
                <div className="label text-paper/40 mb-6">Before · Day 0</div>
                <div className="font-mono text-[11px] leading-relaxed text-paper/55 whitespace-pre overflow-hidden">
{`handle,title,body_html,tags
350xl,350XL,<p>The Wilkins ...</p>,
720-1,,,
720-15,,,
975XL3-5,975XL3,,
008LF-5,,,
2065572,,,
AG-11,,,
500-392,,,
972A-33,,,
F275600,,,
706110-1204,,,
4ALF72GE3,,,
10-flg-90,,,
10-MJ,,,
...`}
                </div>
                <div className="label text-paper/40 mt-6 border-t border-hairline pt-4">
                  300 titles · 38 descriptions · 0 filters
                </div>
              </div>

              {/* AFTER */}
              <div className="p-8 md:p-12 bg-paper text-ink">
                <div className="label text-ink/40 mb-6">After · Day 14</div>
                <div className="text-sm font-mono text-ink/80 leading-relaxed space-y-3">
                  <div className="font-display text-xl not-italic tracking-tight text-ink">
                    Wilkins 975XL3 — 3/4&quot; Reduced Pressure Backflow Preventer
                  </div>
                  <div className="text-ink/65">
                    The 3/4&quot; Wilkins 975XL3 is a reduced pressure zone
                    backflow preventer (RPZ) with a bronze body. Used for
                    high-hazard cross-connection protection in commercial
                    waterworks installations.
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {[
                      "brand:wilkins",
                      "size:0.75",
                      "model:975xl3",
                      "category:complete-assemblies",
                    ].map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 border border-ink/20 text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="label text-ink/40 mt-6 border-t border-hairline-ink pt-4">
                  1,617 titles · 1,551 descriptions · 12 filter categories
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <figure className="mt-24 border-t border-hairline pt-12 max-w-[42ch]">
            <blockquote className="font-display text-2xl md:text-3xl leading-tight tracking-tight">
              <span className="display-italic">
                &ldquo;I&apos;d been quoted four months and forty grand by
                three different agencies. Conduit did it in two weeks for less
                than one of them charged as a deposit.&rdquo;
              </span>
            </blockquote>
            <figcaption className="label text-paper/50 mt-6">
              — Owner, California waterworks distributor
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Metric({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="font-display text-metric leading-none tracking-tight">
        <CountUp end={value} />
      </div>
      <div className="label text-paper/50 mt-3">{label}</div>
    </div>
  );
}
