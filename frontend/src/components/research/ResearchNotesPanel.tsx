import { useState } from 'react';

interface Note {
  id: string;
  type: 'snippet' | 'note';
  text: string;
  citation?: string;
  tags?: string[];
  timestamp: string;
}

interface ResearchNotesPanelProps {
  notes: Note[];
  onSaveNote: (text: string, tags: string[]) => void;
}

export default function ResearchNotesPanel({ notes, onSaveNote }: ResearchNotesPanelProps) {
  const [noteText, setNoteText] = useState('');
  const [activeTab, setActiveTab] = useState<'notes' | 'citations'>('notes');

  const handleSave = () => {
    if (noteText.trim()) {
      onSaveNote(noteText, []);
      setNoteText('');
    }
  };

  return (
    <aside className="w-[320px] shrink-0 bg-surface-container-low border-l border-outline-variant flex flex-col h-full hidden xl:flex shadow-[-4px_0_15px_rgba(0,0,0,0.02)] z-10">
      <div className="flex border-b border-outline-variant px-2 pt-2 bg-surface">
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-4 py-2 font-label-md text-label-md ${activeTab === 'notes' ? 'text-primary border-b-2 border-primary font-semibold' : 'text-on-surface-variant hover:text-primary transition-colors border-b-2 border-transparent'}`}
        >
          Research Notes
        </button>
        <button
          onClick={() => setActiveTab('citations')}
          className={`px-4 py-2 font-label-md text-label-md ${activeTab === 'citations' ? 'text-primary border-b-2 border-primary font-semibold' : 'text-on-surface-variant hover:text-primary transition-colors border-b-2 border-transparent'}`}
        >
          Citation Tree
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Quick Add Note */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-3 shadow-sm focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
          <textarea
            className="w-full bg-transparent border-none p-0 text-body-sm focus:ring-0 resize-none text-on-background"
            placeholder="Jot down a thought or paste a snippet..."
            rows={2}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <div className="flex justify-between items-center mt-2 border-t border-outline-variant pt-2">
            <div className="flex gap-1">
              <button className="text-on-surface-variant hover:text-primary p-1 rounded transition-colors"><span className="material-symbols-outlined text-[16px]">format_bold</span></button>
              <button className="text-on-surface-variant hover:text-primary p-1 rounded transition-colors"><span className="material-symbols-outlined text-[16px]">format_list_bulleted</span></button>
            </div>
            <button
              onClick={handleSave}
              className="bg-primary text-on-primary px-3 py-1 rounded font-label-md text-[11px] hover:bg-tertiary transition-colors"
            >
              Save
            </button>
          </div>
        </div>

        {/* Notes List */}
        {notes.map((note) => (
          <div
            key={note.id}
            className={`bg-surface border border-outline-variant rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden ${
              note.type === 'snippet' ? 'border-l-4 border-l-secondary-fixed' : ''
            }`}
          >
            {note.type === 'snippet' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary-fixed"></div>}
            <div className="flex justify-between items-start mb-2 pl-2">
              <span className="inline-flex items-center gap-1 font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider bg-surface-container px-1.5 py-0.5 rounded">
                <span className="material-symbols-outlined text-[12px]">{note.type === 'snippet' ? 'format_quote' : 'edit_note'}</span>
                {note.type === 'snippet' ? 'Snippet' : 'My Note'}
              </span>
              <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-[16px]">more_vert</span>
              </button>
            </div>
            <p className="font-body-sm text-body-sm text-on-background pl-2 mb-2 italic">{note.text}</p>
            {note.citation && (
              <div className="flex items-center gap-2 pl-2 mt-2">
                <span className="font-citation text-citation text-primary text-[11px] font-medium bg-primary-fixed-dim px-1.5 rounded">{note.citation}</span>
              </div>
            )}
            {note.tags && note.tags.length > 0 && (
              <div className="flex gap-1 mt-3">
                {note.tags.map((tag, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-surface-container-high border border-outline-variant rounded-full text-[9px] font-label-md text-on-surface-variant">{tag}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-outline-variant bg-surface-container-lowest">
        <button className="w-full flex items-center justify-center gap-2 py-2 border border-outline-variant rounded-DEFAULT font-label-md text-label-md text-primary hover:bg-surface-container transition-colors">
          <span className="material-symbols-outlined text-[18px]">ios_share</span> Export Notes
        </button>
      </div>
    </aside>
  );
}