export type StatusRo = "Planificat" | "Rezervat" | "De rezervat" | "De verificat";
export type ActivityStatus = "Ales, nerezervat" | "Planificat, nerezervat";
export type Intensity = "travel" | "relaxed" | "balanced" | "active";
export type Range = [number, number];
export type LatLng = [number, number];
export type Timezone = "Asia/Bangkok" | "Asia/Singapore" | "Europe/Istanbul" | "Europe/Bucharest";

export interface Hotel {
  name: string;
  address: string;
  url?: string;
  checkInTime?: string;
  checkOutTime?: string;
  details: string[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  timezone: Timezone;
  checkIn: string;
  /** Set when travellers arrive after the first paid night. */
  arrivalDate?: string;
  checkOut: string;
  nights: number;
  hotelStatus: StatusRo;
  /** Present only once booked. Public business details only. */
  hotel?: Hotel;
  coordinates: LatLng;
  suggestedAreas: string[];
  highlights: string[];
  logistics: string[];
  notes: string[];
}

export interface MapPoint {
  id: string;
  label: string;
  coordinates: LatLng;
  kind: "airport" | "excursion";
}

export interface RouteLeg {
  from: string;
  to: string;
  mode: "ground" | "flight" | "boat" | "excursion";
  date: string;
}

export interface Flight {
  id: string;
  date: string;
  route: string;
  airline: string;
  flightNumber: string;
  /** ICAO designator for FlightAware, only when it resolves there. */
  flightAware?: string;
  departureLocal: string | null;
  departureTimezone: Timezone;
  arrivalLocal: string | null;
  arrivalTimezone: Timezone;
  status: string;
  statusRo: StatusRo;
  estimatedUsdPerPerson: number | null;
  estimatedUsdForTwo?: number;
  notes?: string[];
}

export interface Day {
  date: string;
  place: string;
  theme: string;
  activities: string[];
  intensity: Intensity;
  walkingHours?: string;
  cyclingHours?: string;
  activityStatus?: ActivityStatus;
  scooter?: boolean;
}

export interface Transfer {
  date: string;
  route: string;
  mode: "ground" | "boat";
  recommended: string;
  options: string[];
  durationDoorToDoor: string;
  /** null = no estimate yet */
  costEuroForTwo: Range | null;
  status: string;
  statusRo: StatusRo;
}

export interface Budget {
  currency: "EUR";
  forTravelers: number;
  excludes: string[];
  targetTotalEuro: number;
  targetBreakdownEuro: Record<string, number>;
  scenarioEstimatesEuro: { economy: number; comfortable: number };
  accommodationByDestinationEuro: Partial<Record<string, { nights: number; perRoomNight: Range; total: Range }>>;
  foodEuroForTwoByDestination: Partial<Record<string, Range>>;
  activitiesEuroForTwoByDestination: Partial<Record<string, Range>>;
  regionalFlightsQuotedUsdForTwo: { airAsia: number; scoot: number; total: number };
  mainTransferBudgetEuroForTwo: { low: number; high: number };
  localTransportAndExcursionsBudgetEuroForTwo: { low: number; high: number };
  defaultExchangeRates: { note: string; EURperUSD: number; EURperTHB: number; EURperSGD: number };
  notes: string[];
}

export interface Bag {
  id: string;
  model: string;
  volumeLiters: number;
  count: number;
  dimensionsCm: string;
}

export interface AirlineLimit {
  id: string;
  airline: string;
  flightId: string;
  combinedCarryOnKgPerPerson: number;
  mainBagMaxCm: [number, number, number];
  personalItemMaxCm: [number, number, number];
}

export interface Luggage {
  travelers: number;
  planned: Bag[];
  optional: Bag[];
  airlineLimits: AirlineLimit[];
  rulesToVerify: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
  /** First date the form can be submitted. */
  windowStart?: string;
  url?: string;
}

export interface TripData {
  schemaVersion: string;
  title: string;
  language: string;
  travelers: number;
  dates: { departureFromRomania: string; firstDestinationArrival: string; returnFlightDate: string; nights: number };
  preferences: string[];
  safety: { scooter: string };
  destinations: Destination[];
  mapPoints: MapPoint[];
  route: RouteLeg[];
  flights: Flight[];
  days: Day[];
  transfers: Transfer[];
  budget: Budget;
  luggage: Luggage;
  checklist: ChecklistItem[];
  assumptions: string[];
  officialLinks: { label: string; url: string }[];
  disclaimer: string;
}
