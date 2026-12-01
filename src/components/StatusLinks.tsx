import { statusLinks } from "@/lib/trip";
import type { Flight } from "@/lib/trip-types";
import { ExtLink } from "./ui";

export function StatusLinks({ flight }: { flight: Flight }) {
  return (
    <p className="no-print mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
      <span className="text-stone-500">Status live:</span>
      {statusLinks(flight).map((l) => (
        <ExtLink key={l.url} href={l.url}>
          {l.label}
        </ExtLink>
      ))}
    </p>
  );
}
