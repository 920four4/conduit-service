"use client";

import { useState } from "react";
import Reveal from "./Reveal";

type FormState = "idle" | "loading" | "success" | "error";

export default function Inquiry() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    skus: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
    } catch {
      setState("error");
    }
  };

  return (
    <section
      id="inquiry"
      className="paper-section relative py-32 md:py-48"
    >
      <div className="max-w-[1480px] mx-auto px-6 md:px-20">
        <Reveal>
          <div className="label text-rust mb-10">08 — Start a build</div>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-12 md:gap-20">
          <Reveal delay={120} className="md:col-span-6">
            <h2 className="font-display text-display-lg max-w-[14ch] tracking-tight mb-10">
              Tell us about
              <br />
              <span className="display-italic">your catalog.</span>
            </h2>
            <p className="text-ink/75 text-lg leading-relaxed max-w-[50ch] mb-10">
              Fill this out and we&apos;ll get back within one business day
              with a short call on the calendar. If we&apos;re a fit, we
              kick off the build the same week.
            </p>
            <div className="space-y-6 border-t border-hairline-ink pt-8 label text-ink/60">
              <div className="flex items-start gap-4">
                <span className="text-rust">▸</span>
                <span>One build per month. No agency overhead.</span>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-rust">▸</span>
                <span>Flat $3,500 fee. Quoted on the first call.</span>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-rust">▸</span>
                <span>Fourteen days from signed intake to delivery.</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={240} className="md:col-span-6">
            {state === "success" ? (
              <div className="border border-ink/20 p-10 md:p-16 bg-paper-dim">
                <div className="label text-rust mb-6">Received</div>
                <h3 className="font-display text-3xl md:text-4xl tracking-tight mb-4">
                  We&apos;ll be in touch
                  <br />
                  <span className="display-italic">within one business day.</span>
                </h3>
                <p className="text-ink/70 leading-relaxed">
                  Check your inbox for a confirmation. If we&apos;re a fit,
                  we&apos;ll send a short intake form and a link to book the
                  kickoff call.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="border border-ink/20 p-8 md:p-10 space-y-6 bg-paper-dim"
              >
                <Field
                  label="Name"
                  required
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                />
                <Field
                  label="Company"
                  required
                  value={form.company}
                  onChange={(v) => setForm({ ...form, company: v })}
                />
                <Field
                  label="Work email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                />
                <Field
                  label="Active SKUs (approximate)"
                  value={form.skus}
                  onChange={(v) => setForm({ ...form, skus: v })}
                  placeholder="e.g. 1,500"
                />
                <TextArea
                  label="What's the current state of your catalog?"
                  value={form.notes}
                  onChange={(v) => setForm({ ...form, notes: v })}
                  placeholder="QuickBooks has X, Shopify has Y, we're stuck on Z..."
                />

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="btn-primary w-full justify-center disabled:opacity-50"
                >
                  {state === "loading" ? "Sending…" : "Submit inquiry"}
                  <span>→</span>
                </button>

                {state === "error" && (
                  <p className="label text-rust">
                    Something went wrong. Email us directly: hello@useconduit.com
                  </p>
                )}

                <p className="label text-ink/40 pt-2 border-t border-hairline-ink">
                  We reply within one business day.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label text-ink/60 mb-2 block">
        {label} {required && <span className="text-rust">*</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-ink/30 pb-3 text-ink font-mono text-base focus:outline-none focus:border-rust transition-colors placeholder:text-ink/30"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label text-ink/60 mb-2 block">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full bg-transparent border-b border-ink/30 pb-3 text-ink font-mono text-base focus:outline-none focus:border-rust transition-colors resize-none placeholder:text-ink/30"
      />
    </div>
  );
}
