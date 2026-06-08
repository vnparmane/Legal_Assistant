interface Hearing {
  date: string;
  time: string;
  court: string;
  case_name: string;
  description: string;
  isToday?: boolean;
}

export default function UpcomingHearings({ hearings }: { hearings: Hearing[] }) {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-sm h-full">
      <h3 className="font-headline-sm text-headline-sm text-primary mb-6">Upcoming Hearings</h3>
      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:w-0.5 before:bg-outline-variant">
        {hearings?.map((h, idx) => (
          <div key={idx} className="relative flex items-start gap-4">
            <div className={`flex items-center justify-center w-6 h-6 rounded-full border-2 border-surface-container-lowest shrink-0 z-10 ${h.isToday ? 'bg-primary text-on-primary' : 'bg-surface-variant text-on-surface-variant'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${h.isToday ? 'bg-on-primary' : 'bg-transparent'}`}></div>
            </div>
            <div className={`flex-1 rounded p-3 border border-outline-variant ${h.isToday ? 'bg-surface shadow-sm' : 'bg-surface-bright'}`}>
              <div className={`font-label-md text-label-md ${h.isToday ? 'text-error' : 'text-on-surface-variant'} mb-1`}>
                {h.isToday ? 'Today' : h.date}, {h.time}
              </div>
              <div className="font-medium text-body-md text-primary leading-tight">{h.court}</div>
              <div className="text-on-surface-variant font-body-sm mt-1">{h.case_name} ({h.description})</div>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-6 w-full py-2 border border-outline-variant rounded font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-colors">
        View Full Calendar
      </button>
    </section>
  );
}