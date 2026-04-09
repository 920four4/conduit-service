export default function Footer() {
  return (
    <footer className="relative border-t border-hairline py-16 md:py-20">
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 bg-rust rounded-full" />
              <span className="font-display text-xl tracking-tight">
                Conduit
              </span>
            </div>
            <p className="text-paper/60 text-base leading-relaxed max-w-sm">
              Catalog operations for distributors. One flat fee, fourteen
              days, done.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="label text-paper/40 mb-4">Product</div>
            <ul className="space-y-3 text-sm text-paper/70">
              <li>
                <a href="#process" className="crawl-link">
                  Process
                </a>
              </li>
              <li>
                <a href="#proof" className="crawl-link">
                  Proof
                </a>
              </li>
              <li>
                <a href="#pricing" className="crawl-link">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="crawl-link">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="label text-paper/40 mb-4">Contact</div>
            <ul className="space-y-3 text-sm text-paper/70">
              <li>
                <a href="mailto:hello@useconduit.com" className="crawl-link">
                  hello@useconduit.com
                </a>
              </li>
              <li>
                <a href="#inquiry" className="crawl-link">
                  Start a build
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="label text-paper/40 mb-4">Based</div>
            <p className="text-sm text-paper/70 leading-relaxed">
              United States
              <br />
              Serving distributors nationwide
            </p>
          </div>
        </div>

        <div className="border-t border-hairline pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="label text-paper/40">
            © {new Date().getFullYear()} Conduit. All rights reserved.
          </div>
          <div className="label text-paper/40">
            We move catalogs, not slogans.
          </div>
        </div>
      </div>
    </footer>
  );
}
