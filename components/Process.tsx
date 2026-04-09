import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "You send. We sort.",
    body: "Upload your QuickBooks item list, any existing Shopify export, and whatever catalog data your distributors provide. CSV, XLSX, Google Sheets — doesn't matter. We reconcile every SKU across every source in the first 72 hours.",
    tag: "Days 1—3",
  },
  {
    n: "02",
    title: "We build the real catalog.",
    body: "Every product gets a real title, a real description in your voice, structured tags for brand / size / model / category, and a clean category taxonomy. Nothing gets copy-pasted from a manufacturer PDF. Nothing gets skipped because it was 'too hard'.",
    tag: "Days 4—11",
  },
  {
    n: "03",
    title: "You import and go live.",
    body: "On day 14 you get a single drop-in Shopify CSV, a staging catalog for products you don't stock yet, and a 30-minute handoff call. Your team imports it, flips the publish switch, and that's it. No retainer. No upsell. We're done.",
    tag: "Day 14",
  },
];

export default function Process() {
  return (
    <section id="process" className="paper-section relative py-32 md:py-48">
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <Reveal>
          <div className="label text-rust mb-10">03 — The process</div>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-24 gap-8">
            <h2 className="font-display text-display-lg max-w-[18ch] tracking-tight">
              Three steps.
              <br />
              <span className="display-italic">Fourteen days.</span>
              <br />
              One flat fee.
            </h2>
            <p className="max-w-sm text-ink/70 leading-relaxed text-lg">
              We do this every month. The reason it takes two weeks and not two
              months is because we&apos;ve built the same catalog a dozen
              different ways and we know which one actually ships.
            </p>
          </div>
        </Reveal>

        <div className="space-y-16 md:space-y-24">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 160}>
              <div className="grid md:grid-cols-12 gap-6 md:gap-12 border-t border-hairline-ink pt-10">
                <div className="md:col-span-2">
                  <div className="font-display text-6xl md:text-7xl leading-none">
                    {s.n}
                  </div>
                  <div className="label text-ink/50 mt-4">{s.tag}</div>
                </div>
                <div className="md:col-span-6">
                  <h3 className="font-display text-3xl md:text-5xl leading-[1.05] tracking-tight mb-2">
                    {s.title}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-ink/75 leading-relaxed text-base">
                    {s.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
