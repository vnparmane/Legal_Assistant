interface Party {
  name: string;
  role: 'Plaintiff' | 'Defendant' | 'Petitioner' | 'Respondent';
}

interface Issue {
  text: string;
}

interface TimelineItem {
  date: string;
  event: string;
  linked_evidence?: string[];
  contradiction?: boolean;
}

interface CaseSummaryProps {
  caseNumber: string;
  parties: Party[];
  jurisdiction: string;
  issues: Issue[];
  timeline: TimelineItem[];
}

export default function CaseSummaryPanel({ caseNumber, parties, jurisdiction, issues, timeline }: CaseSummaryProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-gutter border-b border-outline-variant sticky top-0 bg-surface z-10">
        <h2 className="font-headline-sm text-headline-sm text-primary mb-1">Case Summary</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{caseNumber}</p>
      </div>
      <div className="p-gutter space-y-6 overflow-y-auto flex-1">
        <div>
          <h3 className="font-label-md text-label-md text-secondary mb-2 uppercase tracking-wider">Parties</h3>
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-3 space-y-2">
            {parties?.map((party, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="font-body-sm text-body-sm font-medium">{party.name}</span>
                <span className={`font-label-md text-label-md px-2 py-0.5 rounded ${
                  party.role === 'Plaintiff' || party.role === 'Petitioner' 
                    ? 'text-primary bg-primary-fixed' 
                    : 'text-on-surface-variant bg-surface-container-high'
                }`}>
                  {party.role}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-label-md text-label-md text-secondary mb-2 uppercase tracking-wider">Jurisdiction</h3>
          <div className="flex items-center space-x-2 text-body-sm font-body-sm">
            <span className="material-symbols-outlined text-[16px] text-on-surface-variant">account_balance</span>
            <span>{jurisdiction}</span>
          </div>
        </div>
        <div>
          <h3 className="font-label-md text-label-md text-secondary mb-2 uppercase tracking-wider">Extracted Issues</h3>
          <ul className="space-y-3 font-body-sm text-body-sm">
            {issues?.map((issue, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
                <span>{issue.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-label-md text-label-md text-secondary mb-2 uppercase tracking-wider">Timeline</h3>
          <div className="relative border-l border-outline-variant ml-2 space-y-4 pb-4">
            {timeline?.map((item, idx) => (
              <div key={idx} className="relative pl-4">
                <div className={`absolute w-2 h-2 bg-surface border-2 ${idx === 0 ? 'border-primary' : 'border-outline-variant'} rounded-full -left-[5px] top-1.5`}></div>
                <p className="font-label-md text-label-md text-on-surface-variant">{item.date}</p>
                <p className="font-body-sm text-body-sm">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}