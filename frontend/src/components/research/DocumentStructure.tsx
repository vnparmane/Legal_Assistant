interface Section {
  id: string;
  title: string;
  paragraphs: string;
  children?: Section[];
}

interface DocumentStructureProps {
  sections: Section[];
  onSectionClick: (sectionId: string) => void;
  activeSection?: string;
}

export default function DocumentStructure({ sections, onSectionClick, activeSection }: DocumentStructureProps) {
  return (
    <div className="w-64 shrink-0 bg-surface-container-lowest border-r border-outline-variant flex flex-col h-full hidden lg:flex">
      <div className="p-4 border-b border-outline-variant">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
          <input
            className="w-full bg-surface border border-outline-variant rounded-DEFAULT py-1.5 pl-9 pr-3 font-body-sm text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow"
            placeholder="Search document..."
            type="text"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="font-label-md text-label-md text-on-surface-variant mb-4 uppercase tracking-wider">Document Structure</h3>
        <ul className="space-y-1 font-body-sm text-body-sm text-on-secondary-fixed-variant">
          {sections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => onSectionClick(section.id)}
                className={`w-full text-left px-2 py-1.5 rounded-DEFAULT hover:bg-surface-container flex items-center justify-between group ${
                  activeSection === section.id ? 'bg-surface-container-highest text-primary font-medium' : ''
                }`}
              >
                <span>{section.title}</span>
                <span className="font-citation text-citation text-on-surface-variant opacity-0 group-hover:opacity-100">{section.paragraphs}</span>
              </button>
              {section.children && (
                <ul className="pl-6 border-l border-outline-variant ml-3 mt-1 space-y-1">
                  {section.children.map((child) => (
                    <li key={child.id}>
                      <button
                        onClick={() => onSectionClick(child.id)}
                        className={`w-full text-left px-2 py-1 rounded-DEFAULT hover:bg-surface-container flex items-center justify-between ${
                          activeSection === child.id
                            ? 'bg-primary-fixed-dim text-primary font-medium border-l-2 border-primary -ml-[1px]'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        <span>{child.title}</span>
                        <span className="font-citation text-citation opacity-50">{child.paragraphs}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <h3 className="font-label-md text-label-md text-on-surface-variant mb-3 mt-8 uppercase tracking-wider">Key Entities</h3>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-[10px] border border-outline-variant">
            Unique Identification Authority
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-[10px] border border-outline-variant">
            Biometric Data
          </span>
        </div>
      </div>
    </div>
  );
}