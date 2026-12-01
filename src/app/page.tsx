import Link from "next/link";
import { EntryForms } from "@/components/EntryForms";
import { TripStatus } from "@/components/TripStatus";
import { Note, SectionTitle, StatusBadge } from "@/components/ui";
import { formatDate, trip } from "@/lib/trip";

export default function Dashboard() {
  return (
    <>
      <section className="mb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-lagoon-900 sm:text-3xl">{trip.title}</h1>
        <p className="mt-1 text-sm text-stone-600">
          {formatDate(trip.dates.departureFromRomania)} – {formatDate(trip.dates.returnFlightDate)} · {trip.travelers} persoane ·{" "}
          {trip.dates.nights} nopți de cazare · {trip.destinations.length} destinații
        </p>
      </section>

      <TripStatus />

      <SectionTitle>Traseu</SectionTitle>
      <ol className="grid gap-2 sm:grid-cols-5">
        {trip.destinations.map((d, i) => (
          <li key={d.id}>
            <Link
              href={`/destinatii/#${d.id}`}
              className="block h-full rounded-2xl border border-stone-200 bg-white p-3 shadow-sm transition hover:border-lagoon-500"
            >
              <span className="text-xs font-medium text-coral-600">Etapa {i + 1}</span>
              <span className="block font-semibold text-lagoon-900">{d.name}</span>
              <span className="block text-sm text-stone-600">
                {formatDate(d.checkIn, true)} → {formatDate(d.checkOut, true)}
              </span>
              <span className="mt-1 flex items-center justify-between gap-2 text-sm">
                <span className="whitespace-nowrap font-medium">{d.nights} nopți</span>
                <StatusBadge status={d.hotelStatus} />
              </span>
              <span className="mt-1 block text-xs text-stone-500">{d.hotel?.name ?? "Hotel de stabilit"}</span>
            </Link>
          </li>
        ))}
      </ol>

      <EntryForms />

      <div className="mt-6">
        <Note tone="warn">
          <strong>18 ianuarie:</strong> zborul din Phuket pleacă la 08:55 — fiți la aeroport în jur de 06:00. Noaptea o petreceți la Istanbul, iar
          zborul spre București e pe <strong>19 ianuarie</strong>, la 08:20.
        </Note>
      </div>
    </>
  );
}
