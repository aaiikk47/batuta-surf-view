import { useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Icons8Icon } from './Icons8Icon';
import { BATUTA_CONTACT } from '../data/batuta';

export type RoomKey = 'sea-view' | 'standard';
type SeasonKey = 'swell' | 'dry';
type MealKey = 'bb' | 'hb' | 'fb';

interface SurfTicketCalculatorProps {
  selectedRoom: RoomKey;
  onSelectRoom: (room: RoomKey) => void;
}

const ROOM_OPTIONS: Record<RoomKey, { label: string; sub: string; nightly: number; otaNightly: number }> = {
  'sea-view': {
    label: 'Sea View Balcony',
    sub: 'Direct Cokes & Chickens view',
    nightly: 100,
    otaNightly: 118,
  },
  standard: {
    label: 'Standard Double / Twin',
    sub: '12 m² · Steps to sand deck',
    nightly: 92,
    otaNightly: 108,
  },
};

const MEAL_OPTIONS: Record<MealKey, { label: string; deltaPerNight: number; desc: string }> = {
  bb: { label: 'Bed & Breakfast', deltaPerNight: 0, desc: '07:00 to 10:00 daily' },
  hb: { label: 'Half Board', deltaPerNight: 26, desc: 'Breakfast + dinner' },
  fb: { label: 'Full Board', deltaPerNight: 48, desc: 'All three meals' },
};

const SEASON_OPTIONS: Record<SeasonKey, { label: string; window: string; note: string }> = {
  swell: {
    label: 'SW Monsoon Swell',
    window: 'Mar to Oct',
    note: 'Peak consistent S/SE swells on Cokes & Chickens',
  },
  dry: {
    label: 'NE Dry Sunshine',
    window: 'Nov to Feb',
    note: 'Glassy lagoons, playful shoulders & calm snorkelling',
  },
};

export function SurfTicketCalculator({ selectedRoom, onSelectRoom }: SurfTicketCalculatorProps) {
  const [season, setSeason] = useState<SeasonKey>('swell');
  const [meal, setMeal] = useState<MealKey>('bb');
  const [nights, setNights] = useState<number>(5);
  const [guests, setGuests] = useState<number>(2);
  const [includeSpeedboat, setIncludeSpeedboat] = useState<boolean>(true);
  const [surfBoatTrips, setSurfBoatTrips] = useState<number>(2);

  const calc = useMemo(() => {
    const room = ROOM_OPTIONS[selectedRoom];
    const mealPlan = MEAL_OPTIONS[meal];
    const nightlyDirect = room.nightly + mealPlan.deltaPerNight;
    const nightlyOta = room.otaNightly + mealPlan.deltaPerNight;

    const roomSubtotal = nightlyDirect * nights;
    const otaSubtotal = nightlyOta * nights;
    const transferCost = includeSpeedboat ? guests * 50 : 0; // est. $25 each way per person MLE-Thulusdhoo
    const surfBoatCost = surfBoatTrips * 25 * guests;
    const totalDirect = roomSubtotal + transferCost + surfBoatCost;
    const estimatedSavings = Math.max(0, otaSubtotal - roomSubtotal);

    return {
      room,
      mealPlan,
      nightlyDirect,
      roomSubtotal,
      transferCost,
      surfBoatCost,
      totalDirect,
      estimatedSavings,
    };
  }, [selectedRoom, meal, nights, guests, includeSpeedboat, surfBoatTrips]);

  const inquirySummary = `Hello Batuta Maldives Surf View! I would like to book direct:%0A- Room: ${calc.room.label}%0A- Season: ${SEASON_OPTIONS[season].label} (${SEASON_OPTIONS[season].window})%0A- Stay: ${nights} nights for ${guests} guest(s)%0A- Meal Plan: ${calc.mealPlan.label}%0A- 25-min MLE Speedboat: ${includeSpeedboat ? 'Yes (round-trip)' : 'Not needed'}%0A- Chickens / Reef Surf Boat Trips: ${surfBoatTrips}%0A- Estimated Direct Total: US$${calc.totalDirect}%0APlease confirm availability and transfer timing.`;

  const whatsappHref = `https://wa.me/${BATUTA_CONTACT.whatsappDigits}?text=${inquirySummary}`;
  const mailtoHref = `mailto:${BATUTA_CONTACT.email}?subject=${encodeURIComponent(
    `Direct Booking Inquiry: ${calc.room.label} (${nights} nights, ${guests} guests)`
  )}&body=${inquirySummary}`;

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      <div className="relative grid grid-cols-1 bg-[var(--paper)] text-[var(--paper-ink)] lg:grid-cols-[7fr_3fr]">
        {/* Ticket half-round notches at the 7fr / 3fr seam (desktop) */}
        <span
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -top-3.5 left-[70%] -translate-x-1/2 h-7 w-7 rounded-full bg-[var(--surface-deep)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -bottom-3.5 left-[70%] -translate-x-1/2 h-7 w-7 rounded-full bg-[var(--surface-deep)]"
        />

        {/* Vertical perforation dots (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex flex-col items-center justify-between absolute top-7 bottom-7 left-[70%] -translate-x-1/2 py-3"
        >
          {Array.from({ length: 14 }).map((_, idx) => (
            <span key={idx} className="h-1.5 w-1.5 rounded-full bg-[var(--surface-deep)]" />
          ))}
        </div>

        {/* Left Main Part (7fr) */}
        <div className="p-6 sm:p-10 lg:pr-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="rates-heading"
              className="font-display text-[length:var(--step-head)] font-bold tracking-[-0.035em] text-[var(--paper-ink)]"
            >
              Direct Surf Ticket
            </h2>
            <p className="inline-flex items-center gap-1.5 font-display text-[length:var(--step-small)] font-semibold text-[var(--paper-muted)] tabular-nums">
              <Icons8Icon name="boat" color="0034eb" size={16} />
              MLE to Thulusdhoo · 25 min
            </p>
          </div>

          <p className="mt-3 max-w-[54ch] text-[length:var(--step-body)] text-[var(--paper-muted)]">
            Configure your room, swell window, meal plan, and boat hops to see transparent direct rates before local island taxes.
          </p>

          {/* Room Selector */}
          <div className="mt-8">
            <p className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-[var(--paper-ink)]">
              <Icons8Icon name="bed" color="0034eb" size={16} />
              Room category
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(Object.keys(ROOM_OPTIONS) as RoomKey[]).map((key) => {
                const item = ROOM_OPTIONS[key];
                const active = selectedRoom === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectRoom(key)}
                    aria-pressed={active}
                    className={`cursor-pointer px-4 py-3.5 text-left ${
                      active
                        ? 'bg-[var(--bg)] text-white'
                        : 'bg-[#e3e8f7] text-[var(--paper-ink)] hover:bg-[#d5ddf5]'
                    }`}
                  >
                    <span className="block font-display text-[16px] font-bold">{item.label}</span>
                    <span
                      className={`mt-1 block text-[14px] tabular-nums ${
                        active ? 'text-[#dce4ff]' : 'text-[var(--paper-muted)]'
                      }`}
                    >
                      {item.sub} · US${item.nightly}/night
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Season + Meal Plan */}
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="font-display text-[15px] font-bold text-[var(--paper-ink)]">Surf season</p>
              <div className="mt-3 grid grid-cols-1 gap-2.5">
                {(Object.keys(SEASON_OPTIONS) as SeasonKey[]).map((key) => {
                  const s = SEASON_OPTIONS[key];
                  const active = season === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSeason(key)}
                      aria-pressed={active}
                      className={`cursor-pointer px-4 py-3 text-left ${
                        active
                          ? 'bg-[var(--surface-deep)] text-white'
                          : 'bg-[#e3e8f7] text-[var(--paper-ink)] hover:bg-[#d5ddf5]'
                      }`}
                    >
                      <span className="flex items-baseline justify-between gap-2 font-display text-[15px] font-bold">
                        <span>{s.label}</span>
                        <span className="text-[14px] font-medium tabular-nums">{s.window}</span>
                      </span>
                      <span
                        className={`mt-1 block text-[14px] ${
                          active ? 'text-[#dce4ff]' : 'text-[var(--paper-muted)]'
                        }`}
                      >
                        {s.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-display text-[15px] font-bold text-[var(--paper-ink)]">Meal plan</p>
              <div className="mt-3 grid grid-cols-1 gap-2.5">
                {(Object.keys(MEAL_OPTIONS) as MealKey[]).map((key) => {
                  const m = MEAL_OPTIONS[key];
                  const active = meal === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMeal(key)}
                      aria-pressed={active}
                      className={`cursor-pointer px-4 py-2.5 text-left ${
                        active
                          ? 'bg-[var(--surface-deep)] text-white'
                          : 'bg-[#e3e8f7] text-[var(--paper-ink)] hover:bg-[#d5ddf5]'
                      }`}
                    >
                      <span className="flex items-baseline justify-between gap-2 font-display text-[15px] font-bold">
                        <span>{m.label}</span>
                        <span className="text-[14px] font-medium tabular-nums">
                          {m.deltaPerNight === 0 ? 'Included' : `+US$${m.deltaPerNight}/nt`}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Steppers & Transfers */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="bg-[#e3e8f7] p-4">
              <span className="block font-display text-[14px] font-bold text-[var(--paper-ink)]">Nights</span>
              <div className="mt-2.5 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease nights"
                  onClick={() => setNights((n) => Math.max(2, n - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--surface-deep)] text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-[20px] font-bold tabular-nums">{nights}</span>
                <button
                  type="button"
                  aria-label="Increase nights"
                  onClick={() => setNights((n) => Math.min(14, n + 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--surface-deep)] text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#e3e8f7] p-4">
              <span className="block font-display text-[14px] font-bold text-[var(--paper-ink)]">Guests</span>
              <div className="mt-2.5 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--surface-deep)] text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-[20px] font-bold tabular-nums">{guests}</span>
                <button
                  type="button"
                  aria-label="Increase guests"
                  onClick={() => setGuests((g) => Math.min(3, g + 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--surface-deep)] text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#e3e8f7] p-4">
              <span className="block font-display text-[14px] font-bold text-[var(--paper-ink)]">
                Chickens boats
              </span>
              <div className="mt-2.5 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease surf boat sessions"
                  onClick={() => setSurfBoatTrips((t) => Math.max(0, t - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--surface-deep)] text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-[20px] font-bold tabular-nums">{surfBoatTrips}</span>
                <button
                  type="button"
                  aria-label="Increase surf boat sessions"
                  onClick={() => setSurfBoatTrips((t) => Math.min(10, t + 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--surface-deep)] text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 bg-[#e3e8f7] px-4 py-3.5">
            <div>
              <span className="block font-display text-[15px] font-bold text-[var(--paper-ink)]">
                25-minute MLE Airport speedboat (round-trip)
              </span>
              <span className="block text-[14px] text-[var(--paper-muted)] tabular-nums">
                Estimated US$50 per guest · Coordinated directly with Ibrahim
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIncludeSpeedboat((v) => !v)}
              aria-pressed={includeSpeedboat}
              className={`cursor-pointer px-4 py-2 font-display text-[14px] font-bold ${
                includeSpeedboat
                  ? 'bg-[var(--bg)] text-white'
                  : 'bg-[#cfd8f2] text-[var(--paper-ink)]'
              }`}
            >
              {includeSpeedboat ? 'Included' : 'Add speedboat'}
            </button>
          </div>
        </div>

        {/* Mobile horizontal perforation seam */}
        <div
          aria-hidden="true"
          className="relative flex items-center justify-between px-8 py-2 lg:hidden"
        >
          <span className="absolute -left-3.5 h-7 w-7 rounded-full bg-[var(--surface-deep)]" />
          {Array.from({ length: 16 }).map((_, idx) => (
            <span key={idx} className="h-1.5 w-1.5 rounded-full bg-[var(--surface-deep)]" />
          ))}
          <span className="absolute -right-3.5 h-7 w-7 rounded-full bg-[var(--surface-deep)]" />
        </div>

        {/* Right Stub (3fr) */}
        <div className="flex flex-col justify-between bg-[#e9eefb] p-6 sm:p-8 lg:pl-10">
          <div>
            <p className="font-display text-[length:var(--step-head)] font-bold leading-none tracking-[-0.04em] text-[var(--bg)] tabular-nums">
              US${calc.totalDirect}
            </p>
            <p className="mt-3 font-display text-[length:var(--step-small)] font-bold text-[var(--paper-ink)] tabular-nums">
              Estimated direct total · save ~US${calc.estimatedSavings} vs. OTAs
            </p>

            <dl className="mt-6 space-y-2.5 text-[length:var(--step-small)] text-[var(--paper-muted)] tabular-nums">
              <div className="flex items-baseline justify-between gap-2">
                <dt>
                  {calc.room.label} ({nights} nt)
                </dt>
                <dd className="font-display font-bold text-[var(--paper-ink)]">US${calc.roomSubtotal}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt>MLE Speedboat ({guests} guest{guests > 1 ? 's' : ''})</dt>
                <dd className="font-display font-bold text-[var(--paper-ink)]">US${calc.transferCost}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt>Surf boat trips ({surfBoatTrips})</dt>
                <dd className="font-display font-bold text-[var(--paper-ink)]">US${calc.surfBoatCost}</dd>
              </div>
            </dl>

            <p className="mt-5 text-[length:var(--step-small)] text-[var(--paper-muted)]">
              Free surfboard rack storage, beach loungers, and Wi-Fi included. Green Tax & local GST confirmed on reply.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex h-14 w-full items-center justify-center gap-2 bg-[var(--accent)] px-4 font-display text-[length:var(--step-body)] font-bold text-[var(--accent-ink)]"
            >
              <Icons8Icon name="whatsapp" color="111111" size={18} />
              Book direct on WhatsApp
            </a>
            <a
              href={mailtoHref}
              className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--surface-deep)] px-4 font-display text-[length:var(--step-small)] font-semibold text-white hover:bg-[#14286b]"
            >
              <Icons8Icon name="mail" color="ffffff" size={16} />
              Send email inquiry
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
