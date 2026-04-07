import { cn } from "@/lib/utils";

const seatTone = {
  present: "border-success/30 bg-success/12 text-success",
  late: "border-warning/30 bg-warning/12 text-warning",
  absent: "border-destructive/30 bg-destructive/12 text-destructive"
};

type SeatStatus = keyof typeof seatTone;

type Seat = {
  seat: string;
  name: string;
  status: string;
};

export function SeatingChart({
  seats,
  cols
}: {
  seats: Seat[];
  cols: number;
}) {
  return (
    <div
      className="grid gap-3"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`
      }}
    >
      {seats.map((seat) => (
        <div
          key={seat.seat}
          className={cn(
            "rounded-2xl border p-3 text-center shadow-sm",
            seatTone[(seat.status as SeatStatus) || "present"] ?? seatTone.present
          )}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">{seat.seat}</p>
          <p className="mt-2 text-sm font-semibold">{seat.name}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.2em]">{seat.status}</p>
        </div>
      ))}
    </div>
  );
}
