"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

const STATUS_LABELS = {
  new: "New",
  called: "Called",
  booked: "Booked",
  "no-answer": "No answer",
  "not-interested": "Not interested",
};

const STATUS_STYLES = {
  new: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  called: "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
  booked: "bg-green-500/15 text-green-300 border-green-500/30",
  "no-answer": "bg-orange-500/15 text-orange-300 border-orange-500/30",
  "not-interested": "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
};

const formatDate = (value) =>
  new Date(value).toLocaleString("en-AU", {
    timeZone: "Australia/Melbourne",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/leads")
      .then((res) => res.json())
      .then((data) => setLeads(Array.isArray(data?.leads) ? data.leads : []))
      .catch(() => setLeads([]))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, status } : l)));
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  const counts = leads.reduce((acc, l) => {
    const s = l.status || "new";
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {});

  const shown =
    filter === "all" ? leads : leads.filter((l) => (l.status || "new") === filter);

  return (
    <div className="mx-auto max-w-6xl text-white">
      <h1 className="text-3xl font-bold">Call-back Leads</h1>
      <p className="mt-2 text-zinc-400">
        People who left their number on the website. Call the new ones first, then set the status.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {["all", ...Object.keys(STATUS_LABELS)].map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full border px-4 py-2 text-sm ${
              filter === key
                ? "border-blue-500 bg-blue-600 text-white"
                : "border-white/10 text-zinc-300 hover:border-blue-400"
            }`}
          >
            {key === "all" ? "All" : STATUS_LABELS[key]} (
            {key === "all" ? leads.length : counts[key] || 0})
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-10 text-zinc-400">Loading...</p>
      ) : shown.length === 0 ? (
        <p className="mt-10 text-zinc-400">No leads here yet.</p>
      ) : (
        <div className="mt-6 space-y-3">
          {shown.map((lead) => {
            const status = lead.status || "new";
            return (
              <div
                key={lead._id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-semibold">{lead.name}</span>
                      <span className={`rounded-full border px-3 py-1 text-xs ${STATUS_STYLES[status] || STATUS_STYLES.new}`}>
                        {STATUS_LABELS[status] || status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-400">
                      {formatDate(lead.createdAt)}
                      {lead.suburb ? ` · ${lead.suburb}` : ""}
                      {lead.page ? ` · from ${lead.page}` : ""}
                    </p>
                  </div>

                  <a
                    href={`tel:${lead.phone}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-500"
                  >
                    <Phone size={16} aria-hidden="true" />
                    {lead.phone}
                  </a>
                </div>

                {lead.issue && (
                  <p className="mt-3 whitespace-pre-line text-zinc-300">{lead.issue}</p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {Object.keys(STATUS_LABELS).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => updateStatus(lead._id, key)}
                      disabled={status === key}
                      className={`rounded-lg border px-3 py-1.5 text-xs ${
                        status === key
                          ? "border-blue-500 text-blue-300"
                          : "border-white/10 text-zinc-400 hover:border-blue-400 hover:text-white"
                      }`}
                    >
                      {STATUS_LABELS[key]}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
