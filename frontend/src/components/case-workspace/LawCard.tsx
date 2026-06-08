import ConfidenceBadge from '../shared/ConfidenceBadge';

interface Law {
  act: string;
  section: string;
  applicability: 'green' | 'yellow' | 'red';
  confidence: number;
  reasoning: string;
  supporting_facts: string[];
  citations: string[];
}

export default function LawCard({ law }: { law: Law }) {
  const borderColor = {
    green: 'border-l-primary',
    yellow: 'border-l-secondary',
    red: 'border-l-error',
  }[law.applicability];

  return (
    <div className={`bg-surface border border-outline-variant rounded p-4 relative overflow-hidden flex flex-col border-l-4 ${borderColor}`}>
      <div className="flex justify-between items-start mb-2 pl-2">
        <h4 className="font-citation text-citation text-primary font-medium">{law.act}, § {law.section}</h4>
        <ConfidenceBadge applicability={law.applicability} confidence={law.confidence} />
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant pl-2">{law.reasoning}</p>
    </div>
  );
}