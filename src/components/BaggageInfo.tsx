import Link from "next/link";
import { trip } from "@/lib/trip";
import type { BaggageAllowance } from "@/lib/trip-types";
import { StatusBadge } from "./ui";

export const baggageFor = (flightId: string) => trip.baggage.find((b) => b.flightIds.includes(flightId));

/** One block per traveller: cabin and checked allowance. */
export function BaggagePersons({ allowance }: { allowance: BaggageAllowance }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {allowance.persons.map((p) => (
        <div key={p.who} className="rounded-xl bg-sand-100 px-3 py-2 text-sm">
          <p className="font-medium text-lagoon-900">{p.who}</p>
          <p>🎒 {p.cabin}</p>
          <p className="flex flex-wrap items-center gap-x-2">
            <span>🧳 {p.checked}</span>
            {p.checkedStatus && <StatusBadge status={p.checkedStatus} />}
          </p>
        </div>
      ))}
    </div>
  );
}

export function FlightBaggage({ flightId }: { flightId: string }) {
  const allowance = baggageFor(flightId);
  if (!allowance) return null;
  return (
    <div className="mt-3">
      <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
        <span className="text-stone-500">Bagaje permise</span>
        <Link href={`/bagaje/#${flightId}`} className="text-lagoon-700 underline underline-offset-2">
          Dimensiuni
        </Link>
      </div>
      <BaggagePersons allowance={allowance} />
    </div>
  );
}
