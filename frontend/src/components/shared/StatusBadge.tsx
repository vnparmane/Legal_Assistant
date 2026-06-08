export default function StatusBadge({ status }: { status: 'Active' | 'Closed' | 'Pending' }) {
  const color = status === 'Active' ? 'bg-emerald-500' : status === 'Pending' ? 'bg-yellow-500' : 'bg-outline';
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-surface-container border border-outline-variant font-label-md text-label-md text-primary">
      <span className={`w-1.5 h-1.5 rounded-full ${color}`}></span>
      {status}
    </span>
  );
}