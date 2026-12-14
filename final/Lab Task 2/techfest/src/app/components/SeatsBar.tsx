
type SeatsBarProps = {
  booked: number;
  seats: number;
};

const SeatsBar = ({ booked, seats }: SeatsBarProps) => {
  const percentage = seats > 0
    ? Math.min((booked / seats) * 100, 100)
    : 0;

  const isFull = booked >= seats;

  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-slate-600">Seats Booked</span>
        <span className="font-semibold text-slate-800">
          {booked}/{seats}
        </span>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-full transition-all ${
            isFull ? "bg-red-500" : "bg-blue-600"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-slate-500">
        {isFull ? "No seats available" : `${seats - booked} seats remaining`}
      </p>
    </div>
  );
};

export default SeatsBar;
