import { useState } from 'react';

interface Paragraph {
  number: string;
  text: string;
  citations?: string[];
}

interface Judgment {
  id: string;
  citation: string;
  court: string;
  title: string;
  date: string;
  bench: string;
  paragraphs: Paragraph[];
}

interface DocumentViewerProps {
  judgment: Judgment;
}

export default function DocumentViewer({ judgment }: DocumentViewerProps) {
  const [selectedParagraph, setSelectedParagraph] = useState<string | null>(null);

  const handleSelect = (paraNumber: string) => {
    setSelectedParagraph(paraNumber);
    // In a real app, show floating toolbar with "Save Snippet", "Add Note"
  };

  return (
    <div className="flex-1 h-full bg-surface-bright overflow-y-auto relative shadow-inner">
      {/* Document Header */}
      <div className="max-w-[800px] mx-auto px-8 pt-12 pb-8 border-b border-outline-variant">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-2 py-1 bg-surface-container-high border border-outline-variant rounded-DEFAULT font-citation text-citation text-on-surface-variant">
            {judgment.citation}
          </span>
          <span className="px-2 py-1 bg-surface-container-high border border-outline-variant rounded-DEFAULT font-citation text-citation text-on-surface-variant">
            {judgment.court}
          </span>
        </div>
        <h2 className="font-headline-lg text-headline-lg text-on-background mb-4 font-bold leading-tight">{judgment.title}</h2>
        <div className="flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
          <p>Decided on: {judgment.date}</p>
          <p>Bench: {judgment.bench}</p>
        </div>
      </div>

      {/* Document Body */}
      <article className="max-w-[800px] mx-auto px-8 py-10 font-body-lg text-body-lg text-on-background leading-relaxed space-y-6">
        {judgment.paragraphs.map((para) => (
          <div
            key={para.number}
            className={`flex gap-4 relative ${selectedParagraph === para.number ? 'bg-primary-fixed p-4 rounded-DEFAULT border border-primary-fixed-dim text-on-primary-fixed shadow-sm' : ''}`}
            onClick={() => handleSelect(para.number)}
          >
            {selectedParagraph === para.number && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-DEFAULT -ml-8"></div>}
            <span className={`font-citation text-citation w-8 shrink-0 text-right pt-1 ${selectedParagraph === para.number ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>
              [{para.number}]
            </span>
            <div className="flex-1">
              <p>{para.text}</p>
              {selectedParagraph === para.number && (
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-primary-fixed-dim pt-2">
                  <button className="p-1.5 text-primary hover:bg-surface rounded-DEFAULT transition-colors flex items-center gap-1 font-label-md text-[11px]">
                    <span className="material-symbols-outlined text-[16px]">bookmark_add</span> Save Snippet
                  </button>
                  <button className="p-1.5 text-primary hover:bg-surface rounded-DEFAULT transition-colors flex items-center gap-1 font-label-md text-[11px]">
                    <span className="material-symbols-outlined text-[16px]">comment</span> Add Note
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </article>
    </div>
  );
}