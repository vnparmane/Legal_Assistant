export default function ConfidenceBadge({ applicability, confidence }: { applicability: string; confidence: number }) {
  const labels: Record<string, string> = {
    green: 'High Applicability',
    yellow: 'Moderate Applicability',
    red: 'Low Applicability',
  };
  const bg = {
    green: 'bg-primary-fixed text-primary border-primary-fixed-dim',
    yellow: 'bg-secondary-fixed text-on-secondary-container border-secondary-fixed-dim',
    red: 'bg-error-container text-on-error-container border-error',
  }[applicability] || 'bg-surface-container text-on-surface-variant';

  return (
    <span className={`font-label-md text-label-md px-2 py-1 rounded border ${bg}`}>
      {labels[applicability]} ({Math.round(confidence * 100)}%)
    </span>
  );
}