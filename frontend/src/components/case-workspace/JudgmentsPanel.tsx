import CitationPill from './CitationPill';

interface Judgment {
  case_name: string;
  citation: string;
  similarity_score: number;
  relevant_paragraphs: string[];
  court?: string;
  year?: number;
}

export default function JudgmentsPanel({ judgments }: { judgments: Judgment[] }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-gutter border-b border-outline-variant sticky top-0 bg-surface z-10 flex justify-between items-center">
        <h2 className="font-headline-sm text-headline-sm text-primary">Context &amp; Authorities</h2>
        <button className="text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[20px]">filter_list</span></button>
      </div>
      <div className="p-gutter space-y-4 overflow-y-auto flex-1">
        {judgments?.map((j, idx) => (
          <div key={idx} className="bg-surface-container-lowest border border-outline-variant rounded hover:border-primary transition-colors cursor-pointer group">
            <div className="p-3 border-b border-outline-variant bg-surface-bright rounded-t flex justify-between items-start">
              <div>
                <h4 className="font-citation text-citation text-primary font-medium group-hover:underline">{j.case_name}</h4>
                <p className="font-label-md text-label-md text-on-surface-variant mt-1">{j.citation} {j.court ? `• ${j.court}` : ''} {j.year ? `• ${j.year}` : ''}</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-label-md text-label-md bg-primary-fixed text-primary px-1.5 py-0.5 rounded">{Math.round(j.similarity_score * 100)}% Match</span>
              </div>
            </div>
            <div className="p-3 text-body-sm font-body-sm text-on-background line-clamp-4">
              {j.relevant_paragraphs?.[0]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}