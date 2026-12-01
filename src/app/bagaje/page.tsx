import type { Metadata } from "next";
import { BaggagePersons, baggageFor } from "@/components/BaggageInfo";
import { Card, ExtLink, Note, PageTitle } from "@/components/ui";
import { formatDate, trip } from "@/lib/trip";

export const metadata: Metadata = { title: "Bagaje" };

export default function Bagaje() {
  return (
    <>
      <PageTitle
        title="Bagaje permise"
        subtitle="Ce poate lua fiecare, pe fiecare zbor. Persoana 1 este cea cu Xtra Carry On pe biletul AirAsia."
      />

      <Note tone="warn">
        <strong>Limita care contează:</strong> pe zborul AirAsia din 5 ianuarie, Persoana 2 are doar 7 kg în total, iar biletele AirAsia și
        Scoot nu au bagaj de cală. Cele 23 kg de la Turkish nu se aplică acolo: o valiză de cală trebuie adăugată separat la AirAsia și la Scoot.
      </Note>

      <div className="mt-4 space-y-3">
        {trip.flights.map((f) => {
          const b = baggageFor(f.id);
          if (!b) return null;
          return (
            <section key={f.id} id={f.id} className="scroll-mt-28">
              <Card>
                <p className="text-xs font-medium uppercase tracking-wide text-coral-600">{formatDate(f.date)}</p>
                <h2 className="font-semibold text-lagoon-900">✈️ {f.route}</h2>
                <p className="mb-3 text-sm text-stone-600">
                  {b.airline} · <strong>{f.flightNumber}</strong> · {b.fare}
                </p>
                <BaggagePersons allowance={b} />
                <p className="mt-3 text-sm">📏 {b.sizes.join(" · ")}</p>
                <p className="mt-1 text-xs text-stone-500">
                  {b.source} <ExtLink href={b.url}>{b.airline}</ExtLink>
                </p>
              </Card>
            </section>
          );
        })}
      </div>

      <div className="mt-4">
        <Note>Bagajele peste limită pot fi trimise la cală la poartă. Nu vă bazați pe toleranță la greutate sau dimensiuni.</Note>
      </div>
    </>
  );
}
