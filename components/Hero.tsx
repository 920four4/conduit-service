import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-32 md:pt-40 pb-16"
    >
      {/* Top-right label block */}
      <div className="absolute top-28 md:top-36 right-6 md:right-10 text-right z-10">
        <div className="label text-paper/50 mb-2">Est. 2026</div>
        <div className="label text-paper/50">Catalog Ops · USA</div>
      </div>

      {/* Vertical left rail */}
      <div className="hidden md:block absolute left-10 top-1/2 -translate-y-1/2 z-10">
        <div className="label text-paper/40 [writing-mode:vertical-rl] rotate-180">
          01 — The Pitch
        </div>
      </div>

      <div className="max-w-[1480px] mx-auto px-6 md:px-20 flex-1 flex flex-col justify-center">
        <Reveal>
          <div className="label text-rust mb-10">
            <span className="inline-block w-8 h-px bg-rust align-middle mr-3" />
            For wholesale distributors tired of half-built storefronts
          </div>
        </Reveal>

        <h1 className="font-display font-normal text-display-xl max-w-[18ch] mb-10">
          <Reveal delay={120}>
            <span className="block">Your catalog is</span>
          </Reveal>
          <Reveal delay={240}>
            <span className="block">
              <span className="display-italic">worth more</span>
            </span>
          </Reveal>
          <Reveal delay={360}>
            <span className="block">than your website</span>
          </Reveal>
          <Reveal delay={480}>
            <span className="block">makes it look.</span>
          </Reveal>
        </h1>

        <Reveal delay={720}>
          <p className="max-w-[54ch] text-lg md:text-xl text-paper/75 leading-relaxed mb-12">
            You&apos;ve spent years building inventory, pricing, and supplier
            relationships. Then your Shopify launched half-finished with 300
            products out of 3,000 — missing descriptions, broken filters, zero
            search traffic. Conduit ships the catalog you thought you paid for
            the first time.
          </p>
        </Reveal>

        <Reveal delay={880}>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#inquiry" className="btn-primary">
              Start a build <span>→</span>
            </a>
            <a href="#process" className="btn-secondary">
              See the process
            </a>
          </div>
        </Reveal>

        <Reveal delay={1040}>
          <div className="mt-20 md:mt-28 flex flex-wrap gap-10 md:gap-16 border-t border-hairline pt-10">
            <Stat k="14" label="Day turnaround" />
            <Stat k="$3.5K" label="Flat fee, all-in" />
            <Stat k="1,685" label="Avg SKUs per build" />
            <Stat k="0" label="Subscriptions, retainers, upsells" />
          </div>
        </Reveal>
      </div>

      {/* Bottom scroll hint */}
      <div className="hidden md:flex items-center gap-4 absolute bottom-8 left-1/2 -translate-x-1/2 label text-paper/40">
        <span className="w-8 h-px bg-paper/40" /> Scroll to see the work
        <span className="w-8 h-px bg-paper/40" />
      </div>
    </section>
  );
}

function Stat({ k, label }: { k: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl md:text-4xl tracking-tight">{k}</div>
      <div className="label text-paper/50 mt-1">{label}</div>
    </div>
  );
}
