import Reveal from "./Reveal";

const problems = [
  {
    num: "01",
    title: "QuickBooks has 3,000 items. Shopify has 300.",
    body: "Your agency handed over a store stocked with whatever was easy. Most of your catalog is invisible to customers who'd buy it if they could find it.",
  },
  {
    num: "02",
    title: "Every product page is a wall of blank space.",
    body: "Half your descriptions are the distributor's copy-pasted boilerplate. The other half say nothing at all. Google has no idea what you sell and neither do your buyers.",
  },
  {
    num: "03",
    title: "There's no way to filter by what matters.",
    body: "Customers shopping by brand, size, and model can't narrow anything down. They bounce. Your sales team takes the call instead — if they're lucky enough to get one.",
  },
];

export default function Problem() {
  return (
    <section className="relative py-32 md:py-48 border-t border-hairline">
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <Reveal>
          <div className="label text-rust mb-10">02 — The diagnosis</div>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="font-display text-display-lg max-w-[20ch] mb-20">
            The catalog isn&apos;t the problem.
            <br />
            <span className="display-italic text-paper/60">The last guy</span>{" "}
            was.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {problems.map((p, i) => (
            <Reveal key={p.num} delay={i * 140}>
              <article className="border-t border-hairline pt-8">
                <div className="label text-rust mb-4">{p.num}</div>
                <h3 className="font-display text-2xl md:text-3xl leading-tight mb-5 tracking-tight">
                  {p.title}
                </h3>
                <p className="text-paper/65 text-base leading-relaxed">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
