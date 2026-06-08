import { useState } from 'react';

interface Citation {
  id: string;
  name: string;
  description: string;
  relevance: string; // 'Highly Relevant', 'Contextual'
}

interface CitationSidebarProps {
  citations: Citation[];
  onInsert: (citationId: string) => void;
}

export default function CitationSidebar({ citations, onInsert }: CitationSidebarProps) {
  const [activeTab, setActiveTab] = useState<'outline' | 'citations' | 'chat'>('citations');

  return (
    <aside className="w-[320px] bg-surface border-l border-outline-variant flex flex-col shrink-0 overflow-hidden hidden xl:flex">
      <div className="flex border-b border-outline-variant">
        <button
          onClick={() => setActiveTab('outline')}
          className={`flex-1 py-3 font-label-md text-label-md ${activeTab === 'outline' ? 'text-primary border-b-2 border-primary bg-surface-container-lowest font-semibold' : 'text-on-surface-variant hover:text-primary'}`}
        >
          Outline
        </button>
        <button
          onClick={() => setActiveTab('citations')}
          className={`flex-1 py-3 font-label-md text-label-md ${activeTab === 'citations' ? 'text-primary border-b-2 border-primary bg-surface-container-lowest font-semibold' : 'text-on-surface-variant hover:text-primary'}`}
        >
          Citations
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 font-label-md text-label-md ${activeTab === 'chat' ? 'text-primary border-b-2 border-primary bg-surface-container-lowest font-semibold' : 'text-on-surface-variant hover:text-primary'}`}
        >
          AI Chat
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'outline' && (
          <div>
            <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-3">Document Structure</h4>
            <ul className="space-y-1 font-body-sm text-body-sm text-on-surface">
              <li><a href="#" className="block px-2 py-1.5 hover:bg-surface-container rounded truncate">Title &amp; Jurisdiction</a></li>
              <li><a href="#" className="block px-2 py-1.5 hover:bg-surface-container rounded truncate">Parties</a></li>
              <li><a href="#" className="block px-2 py-1.5 hover:bg-surface-container rounded truncate font-medium border-l-2 border-primary text-primary bg-primary-fixed/20">Motion to Dismiss</a>
                <ul className="ml-4 mt-1 space-y-1 border-l border-outline-variant pl-2">
                  <li><a href="#" className="block px-2 py-1 hover:bg-surface-container rounded truncate text-on-surface-variant">1. Factual Background</a></li>
                  <li><a href="#" className="block px-2 py-1 bg-surface-container-high rounded truncate font-medium">2. Legal Arguments</a></li>
                </ul>
              </li>
            </ul>
          </div>
        )}
        {activeTab === 'citations' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Suggested Citations</h4>
              <span className="material-symbols-outlined text-[16px] text-primary cursor-pointer" title="AI Generated">magic_button</span>
            </div>
            <div className="space-y-3">
              {citations.map((c) => (
                <div key={c.id} className="bg-surface-container-lowest border border-outline-variant p-3 rounded hover:border-primary transition-colors cursor-pointer group">
                  <div className="flex items-start justify-between">
                    <h5 className="font-citation text-citation font-semibold text-primary group-hover:underline">{c.name}</h5>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide ${
                      c.relevance === 'Highly Relevant' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>{c.relevance}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">{c.description}</p>
                  <div className="mt-2 flex justify-end">
                    <button
                      onClick={() => onInsert(c.id)}
                      className="text-[10px] font-label-md uppercase text-primary hover:bg-primary-fixed px-2 py-1 rounded transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">add</span> Insert
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'chat' && (
          <div className="text-center text-on-surface-variant mt-10">
            <span className="material-symbols-outlined text-[40px]">chat</span>
            <p className="mt-2">AI Chat coming soon</p>
          </div>
        )}
      </div>
    </aside>
  );
}