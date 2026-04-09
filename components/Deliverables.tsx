import Reveal from "./Reveal";

const deliverables = [
  {
    group: "Data",
    items: [
      "Reconciliation of QuickBooks, Shopify, and distributor sources",
      "Real pricing, costs, and inventory levels applied from your books",
      "Duplicate and orphan-SKU detection with a clean audit sheet",
    ],
  },
  {
    group: "Copy",
    items: [
      "Product title for every SKU in a consistent, scannable format",
      "2–3 sentence description in your brand voice",
      "No manufacturer copy-paste. No placeholder text. No blank bodies.",
    ],
  },
  {
    group: "Taxonomy",
    items: [
      "Structured tags: brand, size, model, category",
      "Range-aware size tagging so a 3/4–1 inch kit shows for both sizes",
      "12+ category buckets mirroring how your customers actually shop",
    ],
  },
  {
    group: "Delivery",
    items: [
      "Single drop-in Shopify import CSV — full 47-column schema",
      "Companion review sheet with match confidence and source tracking",
      "Staging catalog for distributor products you don't stock yet",
      "30-minute handoff call with your team",
    ],
  },
];

export default function Deliverables() {
  return (
    <section className="paper-section py-32 md:py-48">
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <Reveal>
          <div className="label text-rust mb-10">05 — The manifest</div>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-24 gap-8">
            <h2 className="font-display text-display-lg max-w-[16ch] tracking-tight">
              What shows up
              <br />
              <span className="display-italic">on day 14.</span>
            </h2>
            <p className="max-w-md text-ink/70 leading-relaxed text-lg">
              No charts. No slide decks. No &ldquo;implementation roadmap.&rdquo;
              Just a set of files that your store was supposed to have from the
              start.
            </p>
          </div>
        </Reveal>

        <div className="space-y-16">
          {deliverables.map((d, i) => (
            <Reveal key={d.group} delay={i * 120}>
              <div className="grid md:grid-cols-12 gap-6 border-t border-hairline-ink pt-8">
                <div className="md:col-span-3">
                  <div className="label text-rust">0{i + 1}</div>
                  <div className="font-display text-4xl md:text-5xl tracking-tight mt-3">
                    {d.group}
                  </div>
                </div>
                <ul className="md:col-span-9 space-y-4">
                  {d.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-4 text-ink/80 text-lg leading-snug"
                    >
                      <span className="label text-rust pt-1.5 shrink-0">
                        ▸
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
