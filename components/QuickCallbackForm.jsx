"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, Clock3, CheckCircle2 } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white placeholder:text-slate-400 outline-none transition focus:border-blue-500";

/*
 * Short "call me back" form. Four quick fields instead of the full
 * multi-step booking, for people who want to talk to a mechanic first.
 */
export default function QuickCallbackForm({
  heading = "Not sure what's wrong? Get a call back",
  defaultSuburb = "",
  defaultIssue = "",
}) {
  const pathname = usePathname();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    suburb: defaultSuburb,
    issue: defaultIssue,
    company: "",
  });
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, page: pathname }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please call 0406 396 397.");
        return;
      }

      setStatus("sent");

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          form: "quick_callback",
          page_path: pathname,
          transport_type: "beacon",
        });
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please call 0406 396 397.");
    }
  };

  return (
    <section
      id="call-back"
      className="border-t border-white/10 bg-black px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="call-back-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 via-[#0B1220] to-black p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <h2
            id="call-back-heading"
            className="text-2xl font-bold text-white sm:text-3xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-slate-300">
            Leave your name and number and a mechanic will call you back,
            usually within 30 minutes between 7am and 9pm. No obligation and
            no booking form to fill in.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-blue-400" aria-hidden="true" />
              7 days a week, 7am to 9pm
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
              In a hurry?{" "}
              <a
                href="tel:0406396397"
                className="inline-block py-2 font-semibold text-blue-400 underline underline-offset-2"
              >
                Call 0406 396 397
              </a>
            </li>
          </ul>
        </div>

        {status === "sent" ? (
          <div
            className="flex flex-col items-start gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 p-6 text-white"
            role="status"
          >
            <CheckCircle2 className="h-8 w-8 text-green-400" aria-hidden="true" />
            <p className="text-lg font-semibold">Thanks, we&apos;ve got your request.</p>
            <p className="text-slate-300">
              We&apos;ll call you back from 0406 396 397 shortly. If it&apos;s
              urgent, you can call us now.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
            <div>
              <label htmlFor="cb-name" className="mb-1 block text-sm text-slate-300">
                Your name
              </label>
              <input
                id="cb-name"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={update("name")}
                className={inputClass}
                placeholder="e.g. Sam"
              />
            </div>
            <div>
              <label htmlFor="cb-phone" className="mb-1 block text-sm text-slate-300">
                Mobile number
              </label>
              <input
                id="cb-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={update("phone")}
                className={inputClass}
                placeholder="04xx xxx xxx"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cb-suburb" className="mb-1 block text-sm text-slate-300">
                Suburb
              </label>
              <input
                id="cb-suburb"
                name="suburb"
                autoComplete="address-level2"
                value={form.suburb}
                onChange={update("suburb")}
                className={inputClass}
                placeholder="e.g. Tarneit"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cb-issue" className="mb-1 block text-sm text-slate-300">
                What does your car need? (optional)
              </label>
              <textarea
                id="cb-issue"
                name="issue"
                rows={3}
                value={form.issue}
                onChange={update("issue")}
                className={inputClass}
                placeholder="e.g. service due, brakes squealing, won't start"
              />
            </div>

            {/* Honeypot for bots, hidden from people and screen readers */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="cb-company">Company</label>
              <input
                id="cb-company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={update("company")}
              />
            </div>

            {message && (
              <p className="text-sm text-red-400 sm:col-span-2" role="alert">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60 sm:col-span-2"
            >
              {status === "sending" ? "Sending..." : "Call me back"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
