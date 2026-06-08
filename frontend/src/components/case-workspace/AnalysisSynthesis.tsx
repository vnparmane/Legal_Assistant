import CitationPill from './CitationPill';
import { useCitations } from '../../hooks/useCitations';

export default function AnalysisSynthesis({ summary }: { summary: string }) {
  const { fetchCitation } = useCitations();

  // In a real app, summary would be parsed to extract citation references; here we just display as HTML-like text.
  return (
    <div className="space-y-4 pt-4 border-t border-outline-variant">
      <h3 className="font-headline-sm text-headline-sm text-primary flex items-center space-x-2">
        <span className="material-symbols-outlined text-[20px]">psychology</span>
        <span>AI Reasoning &amp; Synthesis</span>
      </h3>
      <div className="prose prose-sm max-w-none text-body-md font-body-md text-on-background space-y-4"
           dangerouslySetInnerHTML={{ __html: summary }} />
    </div>
  );
}