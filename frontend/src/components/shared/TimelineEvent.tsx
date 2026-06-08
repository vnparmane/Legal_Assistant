export default function TimelineEvent({
  date,
  event,
  isActive = false,
}: {
  date: string;
  event: string;
  isActive?: boolean;
}) {
  return (
    <div className="relative pl-4">
      <div
        className={`absolute w-2 h-2 bg-surface border-2 ${
          isActive ? 'border-primary' : 'border-outline-variant'
        } rounded-full -left-[5px] top-1.5`}
      ></div>
      <p className="font-label-md text-label-md text-on-surface-variant">{date}</p>
      <p className="font-body-sm text-body-sm">{event}</p>
    </div>
  );
}