import { useState } from 'react';

export default function CitationPill({ citation, onResolve }: { citation: string; onResolve: (text: string) => void }) {
  const [expanded, setExpanded] = useState(false);

  const handleClick = () => {
    if (!expanded) {
      onResolve(citation);
      setExpanded(true);
    } else {
      setExpanded(false);
    }
  };

  return (
    <span
      onClick={handleClick}
      className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-surface-container-high border border-outline-variant text-citation font-citation cursor-pointer hover:bg-surface-dim transition-colors"
    >
      {citation}
    </span>
  );
}