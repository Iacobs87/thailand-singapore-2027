"use client";
import { useEffect, useState } from "react";
import { useChecklist } from "@/lib/checklist-state";
import { formatDate, localToUtcMs, timeOf, trip, TZ_LABEL } from "@/lib/trip";
import type { EntryForm } from "@/lib/trip-types";
import { Card, SectionTitle } from "./ui";

type Phase = "closed" | "open" | "late" | "past";

function plural(n: number, one: string, few: string) {
  if (n === 1) return `1 ${one}`;
  const rest = n % 100;
  return n === 0 || (rest > 0 && rest < 20) ? `${n} ${few}` : `${n} de ${few}`;
}

function remaining(ms: number) {
  const mins = Math.max(0, Math.ceil(ms / 60_000));
  const d = Math.floor(mins / 1440);
  const h = Math.floor((mins % 1440) / 60);
  const m = mins % 60;
  if (d > 0) return h > 0 ? `${plural(d, "zi", "zile")} și ${plural(h, "oră", "ore")}` : plural(d, "zi", "zile");
  if (h > 0) return m > 0 ? `${plural(h, "oră", "ore")} și ${plural(m, "minut", "minute")}` : plural(h, "oră", "ore");
  return plural(m, "minut", "minute");
}

/** Window opens at local midnight at the destination; the deadline is departure of the flight there. */
function phaseOf(f: EntryForm, now: number): Phase {
  if (now < localToUtcMs(`${f.windowStart}T00:00`, f.arrivalTimezone)) return "closed";
  if (now < localToUtcMs(f.departureLocal, f.departureTimezone)) return "open";
  if (now < localToUtcMs(f.arrivalLocal, f.arrivalTimezone)) return "late";
  return "past";
}

const BOX: Record<Phase, string> = {
  closed: "bg-sand-100 text-stone-800",
  open: "bg-amber-100 text-amber-950",
  late: "bg-rose-100 text-rose-950",
  past: "bg-stone-100 text-stone-600",
};

export function EntryForms() {
  const [state, setState] = useChecklist();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 30_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  // Forms for a country already entered drop off; the section goes away after the last one.
  const forms = trip.entryForms.filter((f) => now === null || phaseOf(f, now) !== "past");
  if (forms.length === 0) return null;

  return (
    <>
      <SectionTitle>Formalități de intrare</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-3">
        {forms.map((f) => {
          const done = !!state.done[f.checklistId];
          const phase = now === null ? null : phaseOf(f, now);
          return (
            <Card key={f.checklistId} className="flex flex-col">
              <p className="text-xs font-medium uppercase tracking-wide text-coral-600">
                {f.flag} {f.country} · sosire {formatDate(f.arrivalLocal.slice(0, 10), true)}
              </p>
              <h3 className="mt-0.5 font-semibold text-lagoon-900">{f.title}</h3>
              <p className="text-sm text-stone-600">{f.subtitle}</p>

              <div
                className={`mt-3 min-h-[4.5rem] rounded-xl px-3 py-2 ${done ? "bg-emerald-100 text-emerald-950" : BOX[phase ?? "closed"]}`}
              >
                {done ? (
                  <p className="font-semibold">✓ Completat</p>
                ) : phase === null ? null : phase === "closed" ? (
                  <>
                    <p className="text-xs">Se deschide în</p>
                    <p className="text-lg font-semibold tabular-nums">
                      {remaining(localToUtcMs(`${f.windowStart}T00:00`, f.arrivalTimezone) - (now ?? 0))}
                    </p>
                  </>
                ) : phase === "open" ? (
                  <>
                    <p className="text-xs">🔔 Completați acum. Până la zbor mai sunt</p>
                    <p className="text-lg font-semibold tabular-nums">
                      {remaining(localToUtcMs(f.departureLocal, f.departureTimezone) - (now ?? 0))}
                    </p>
                  </>
                ) : (
                  <p className="font-semibold">⚠️ Zborul a plecat. Completați înainte de controlul pașapoartelor.</p>
                )}
              </div>

              <dl className="mt-3 space-y-1.5 text-sm">
                <div>
                  <dt className="text-xs text-stone-500">Recomandat</dt>
                  <dd className="font-medium">{f.recommended}</dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-500">Se poate completa</dt>
                  <dd>
                    din {formatDate(f.windowStart, true)}; terminați înainte de zborul din {formatDate(f.departureLocal.slice(0, 10), true)},{" "}
                    {timeOf(f.departureLocal)} <span className="text-stone-500">· {TZ_LABEL[f.departureTimezone]}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-auto pt-3">
                <a
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg bg-lagoon-600 px-3 py-2 text-center text-sm font-medium text-white hover:bg-lagoon-700"
                >
                  Deschide formularul oficial
                </a>
                <label className="mt-2 flex cursor-pointer items-center gap-2 rounded-lg px-1 py-1.5 text-sm">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={(e) => setState((s) => ({ ...s, done: { ...s.done, [f.checklistId]: e.target.checked } }))}
                    className="h-5 w-5 accent-lagoon-600"
                  />
                  Completat pentru amândoi
                </label>
              </div>
            </Card>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-stone-500">
        Ambele țări cer completarea în ultimele 3 zile, inclusiv ziua sosirii. Folosiți doar site-urile oficiale. Bifa se salvează pe acest
        dispozitiv și apare și în Checklist.
      </p>
    </>
  );
}
