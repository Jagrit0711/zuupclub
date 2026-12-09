import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events — Zuup Clubs" }] }),
  component: EventsDirectoryPage,
});

interface LiveEvent {
  id: string;
  slug: string;
  title: string;
  club_slug?: string | null;
  summary: string;
  event_date: string;
  venue: string;
  city: string;
  ticket_price_inr: number;
  banner_color: string;
}

function EventsDirectoryPage() {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://events.zuup.dev/api/events")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load live events");
        return res.json();
      })
      .then((data: { events?: LiveEvent[] }) => {
        setEvents(data.events || []);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Could not load events");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-[100dvh] bg-background text-foreground">
      <SiteNav />
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-white/60 mb-3">
              Unified Events &amp; Check-In
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-white">
              Build, host, and check in with QR passes.
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://events.zuup.dev/scan"
              target="_blank"
              rel="noreferrer"
              className="h-11 px-5 rounded-full border border-white/20 text-white text-sm font-medium inline-flex items-center hover:border-white/50 transition-colors"
            >
              Volunteer Scanner
            </a>
            <a
              href="https://events.zuup.dev/builder"
              target="_blank"
              rel="noreferrer"
              className="h-11 px-5 rounded-full bg-[#FF3D7F] text-white text-sm font-semibold inline-flex items-center hover:opacity-90 transition-opacity"
            >
              Open Event Builder
            </a>
          </div>
        </div>

        {loading && (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-56 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse" />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-200">
            {error}. You can still visit{" "}
            <a href="https://events.zuup.dev" className="underline font-semibold">
              events.zuup.dev
            </a>{" "}
            directly.
          </div>
        )}

        {!loading && !error && (
          <div className="grid md:grid-cols-3 gap-6">
            {events.map((ev) => (
              <article
                key={ev.id}
                className="rounded-2xl border border-white/15 bg-white/[0.02] p-6 flex flex-col justify-between"
                style={{ borderTopWidth: "3px", borderTopColor: ev.banner_color || "#f59e0b" }}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-white/60 mb-3">
                    <span>{ev.city}</span>
                    <span>{ev.ticket_price_inr > 0 ? `INR ${ev.ticket_price_inr}` : "Free Pass"}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">{ev.title}</h2>
                  <p className="text-sm text-white/70 mb-6">{ev.summary}</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-white/50 mb-4">
                    {ev.event_date.slice(0, 10)} · {ev.venue || "Online"}
                  </p>
                  <a
                    href={`https://events.zuup.dev/events/${ev.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full h-10 rounded-full bg-white text-black text-sm font-semibold inline-flex items-center justify-center hover:bg-white/90 transition-colors"
                  >
                    Register &amp; Get Pass
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
