import { useEffect, useMemo, useState } from "react";
import { Check, Clock, Inbox, Plus, RotateCcw, Send } from "lucide-react";
import { useDesk } from "@/lib/desk-store";
import type { Piece, Status, Urgency } from "@/lib/desk-types";

const URGENCY_LABEL: Record<Urgency, string> = {
  breaking: "Breaking",
  recent: "Recent",
  evergreen: "Evergreen",
  personal: "Needs you",
};

const STATUS_LABEL: Record<Status, string> = {
  inbox: "Research",
  drafted: "Draft",
  approved: "Approved",
  scheduled: "Scheduled",
  published: "Logged",
  rejected: "Dropped",
};

function copyText(text: string) {
  void navigator.clipboard?.writeText(text);
}

export function Desk() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) {
    return (
      <main className="min-h-screen bg-bg px-4 py-10 text-ink">
        <p className="text-sm text-muted">Opening the desk…</p>
      </main>
    );
  }
  return <DeskApp />;
}

function DeskApp() {
  const pieces = useDesk((s) => s.pieces);
  const profile = useDesk((s) => s.profile);
  const setProfile = useDesk((s) => s.setProfile);
  const selectedId = useDesk((s) => s.selectedId);
  const select = useDesk((s) => s.select);
  const patch = useDesk((s) => s.patch);
  const setStatus = useDesk((s) => s.setStatus);
  const addFromPrompt = useDesk((s) => s.addFromPrompt);
  const reset = useDesk((s) => s.reset);

  const [filter, setFilter] = useState<Status | "all">("all");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [pillar, setPillar] = useState("Engineering");
  const [copied, setCopied] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const selected = pieces.find((p) => p.id === selectedId) ?? pieces[0];
  const visible = useMemo(
    () => (filter === "all" ? pieces : pieces.filter((p) => p.status === filter)),
    [pieces, filter],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: pieces.length };
    for (const p of pieces) c[p.status] = (c[p.status] ?? 0) + 1;
    return c;
  }, [pieces]);

  if (!selected) return null;
  const liveBody = selected.body || selected.recommended;
  const handle = profile.handle.replace(/^@/, "");

  function useVariant(text: string) {
    patch(selected.id, {
      body: text,
      status: selected.status === "inbox" ? "drafted" : selected.status,
    });
  }

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted uppercase">Editorial desk</p>
            <h1 className="font-display text-3xl leading-none">{handle ? `@${handle}` : "Signal desk"}</h1>
            <p className="mt-2 max-w-xl text-sm text-muted">
              {profile.name ? `${profile.name}. ` : "Set your handle and it becomes your desk. "}
              Research, draft, approve. Nothing posts itself.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowProfile((v) => !v)}
              className="rounded-md border border-line bg-bg px-3 py-2 text-sm"
            >
              Your account
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-muted"
            >
              <RotateCcw className="size-4" /> Reset
            </button>
          </div>
        </div>
      </header>

      {showProfile && (
        <div className="border-b border-line bg-accent-soft">
          <div className="mx-auto grid max-w-6xl gap-3 px-4 py-4 md:grid-cols-2">
            <Field label="Handle" value={profile.handle} onChange={(v) => setProfile({ handle: v })} placeholder="yourhandle" />
            <Field label="Name" value={profile.name} onChange={(v) => setProfile({ name: v })} placeholder="How you sign posts" />
            <label className="text-sm md:col-span-2">
              What you cover
              <input
                value={profile.pillars}
                onChange={(e) => setProfile({ pillars: e.target.value })}
                className="mt-1 w-full rounded-md border border-line bg-surface px-3 py-2"
              />
            </label>
            <Area label="Voice — do" value={profile.voiceDo} onChange={(v) => setProfile({ voiceDo: v })} />
            <Area label="Voice — never" value={profile.voiceDont} onChange={(v) => setProfile({ voiceDont: v })} />
          </div>
        </div>
      )}

      <main className="mx-auto grid max-w-6xl gap-4 px-4 py-4 lg:grid-cols-[280px_1fr]">
        <aside className="flex flex-col gap-4">
          <nav className="flex flex-wrap gap-2 lg:flex-col">
            <FilterChip label="All" n={counts.all ?? 0} active={filter === "all"} onClick={() => setFilter("all")} />
            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
              <FilterChip
                key={s}
                label={STATUS_LABEL[s]}
                n={counts[s] ?? 0}
                active={filter === s}
                onClick={() => setFilter(s)}
              />
            ))}
          </nav>
          <form
            className="rounded-lg border border-line bg-surface p-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!title.trim()) return;
              addFromPrompt(title, notes, pillar);
              setTitle("");
              setNotes("");
            }}
          >
            <p className="mb-2 flex items-center gap-2 text-sm font-medium">
              <Plus className="size-4" /> New brief
            </p>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Topic" className="mb-2 w-full rounded-md border border-line bg-bg px-3 py-2 text-sm" />
            <input value={pillar} onChange={(e) => setPillar(e.target.value)} placeholder="Pillar" className="mb-2 w-full rounded-md border border-line bg-bg px-3 py-2 text-sm" />
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What happened. No invented facts." rows={4} className="mb-2 w-full rounded-md border border-line bg-bg px-3 py-2 text-sm" />
            <button type="submit" className="w-full rounded-md bg-ink px-3 py-2 text-sm text-bg">Add to queue</button>
          </form>
        </aside>

        <section className="grid gap-4 md:grid-cols-[240px_1fr]">
          <ul className="flex max-h-[70vh] flex-col gap-2 overflow-auto">
            {visible.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => select(p.id)}
                  className={"w-full rounded-lg border px-3 py-3 text-left " + (p.id === selected.id ? "border-ink bg-surface" : "border-line bg-surface/70")}
                >
                  <p className="text-xs text-muted">{URGENCY_LABEL[p.urgency]} · {p.pillar}</p>
                  <p className="mt-1 text-sm font-medium leading-snug">{p.title}</p>
                  <p className="mt-1 text-xs text-muted">{STATUS_LABEL[p.status]}</p>
                </button>
              </li>
            ))}
          </ul>

          <article className="rounded-lg border border-line bg-surface p-4">
            <p className="text-xs font-medium tracking-wide text-accent uppercase">
              {URGENCY_LABEL[selected.urgency]} · {STATUS_LABEL[selected.status]}
            </p>
            <h2 className="font-display text-2xl leading-tight">{selected.title}</h2>
            <Brief piece={selected} />
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <DraftCard label="Recommended" text={selected.recommended} onUse={() => selected.recommended && useVariant(selected.recommended)} />
              <DraftCard label="Alternate angle" text={selected.alternative} onUse={() => selected.alternative && useVariant(selected.alternative)} />
            </div>
            <label className="mt-4 block text-sm font-medium">
              Post, exactly as it would appear
              <textarea
                value={liveBody}
                onChange={(e) => patch(selected.id, { body: e.target.value, status: selected.status === "inbox" ? "drafted" : selected.status })}
                rows={8}
                className="mt-1 w-full rounded-md border border-line bg-bg px-3 py-2 text-sm leading-relaxed"
              />
            </label>
            <div className="mt-3 flex flex-wrap items-end gap-2">
              <label className="text-sm">
                <span className="mb-1 flex items-center gap-1 text-muted"><Clock className="size-3.5" /> Slot</span>
                <input type="datetime-local" value={selected.scheduledFor} onChange={(e) => patch(selected.id, { scheduledFor: e.target.value })} className="rounded-md border border-line bg-bg px-2 py-2 text-sm" />
              </label>
              <button type="button" onClick={() => { copyText(liveBody); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="rounded-md border border-line px-3 py-2 text-sm">{copied ? "Copied" : "Copy post"}</button>
              <button type="button" disabled={!liveBody.trim()} onClick={() => setStatus(selected.id, "approved")} className="inline-flex items-center gap-1 rounded-md bg-ink px-3 py-2 text-sm text-bg disabled:opacity-40"><Check className="size-4" /> Approve</button>
              <button type="button" disabled={!selected.scheduledFor || !liveBody.trim()} onClick={() => patch(selected.id, { status: "scheduled", body: liveBody })} className="inline-flex items-center gap-1 rounded-md border border-ink px-3 py-2 text-sm disabled:opacity-40"><Send className="size-4" /> Schedule</button>
              <button type="button" onClick={() => patch(selected.id, { status: "published", body: liveBody })} className="rounded-md border border-line px-3 py-2 text-sm text-muted">Log as posted</button>
              <button type="button" onClick={() => setStatus(selected.id, "rejected")} className="rounded-md px-3 py-2 text-sm text-muted">Drop</button>
            </div>
            {(selected.status === "scheduled" || selected.status === "published") && (
              <label className="mt-4 block text-sm">
                What worked
                <input value={selected.feedback} onChange={(e) => patch(selected.id, { feedback: e.target.value })} placeholder="Replies, saves, what to repeat" className="mt-1 w-full rounded-md border border-line bg-bg px-3 py-2 text-sm" />
              </label>
            )}
            {selected.sources.length > 0 && (
              <ul className="mt-4 flex flex-col gap-1 text-sm">
                {selected.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="text-accent underline">{s.label}</a></li>
                ))}
              </ul>
            )}
          </article>
        </section>
      </main>
      <QueueStrip pieces={pieces} />
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="text-sm">
      {label}
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-md border border-line bg-surface px-3 py-2" />
    </label>
  );
}

function Area({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="text-sm">
      {label}
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={5} className="mt-1 w-full rounded-md border border-line bg-surface px-3 py-2" />
    </label>
  );
}

function Brief({ piece }: { piece: Piece }) {
  const rows: [string, string][] = [
    ["What happened", piece.happened],
    ["Technically interesting", piece.interesting],
    ["Why it matters", piece.why],
    ["What is new", piece.fresh],
    ["Limits", piece.limits],
    ["Angle", piece.angle],
  ];
  return (
    <dl className="mt-4 grid gap-3">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs font-medium tracking-wide text-muted uppercase">{k}</dt>
          <dd className="text-sm">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function DraftCard({ label, text, onUse }: { label: string; text: string; onUse: () => void }) {
  return (
    <div className="rounded-md border border-line bg-bg p-3">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">{label}</p>
        <button type="button" disabled={!text} onClick={onUse} className="text-xs text-accent disabled:opacity-40">Use</button>
      </div>
      <p className="whitespace-pre-wrap text-sm">{text || "—"}</p>
    </div>
  );
}

function FilterChip({ label, n, active, onClick }: { label: string; n: number; active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={"flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm " + (active ? "border-ink bg-ink text-bg" : "border-line bg-surface")}>
      <span className="inline-flex items-center gap-2"><Inbox className="size-3.5" /> {label}</span>
      <span>{n}</span>
    </button>
  );
}

function QueueStrip({ pieces }: { pieces: Piece[] }) {
  const upcoming = pieces.filter((p) => p.status === "scheduled" && p.scheduledFor).slice().sort((a, b) => a.scheduledFor.localeCompare(b.scheduledFor));
  if (upcoming.length === 0) return null;
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">Approved schedule</p>
        <ul className="mt-2 flex flex-col gap-1 text-sm">
          {upcoming.map((p) => (
            <li key={p.id}><span className="text-muted">{p.scheduledFor.replace("T", " ")}</span> · {p.title}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
