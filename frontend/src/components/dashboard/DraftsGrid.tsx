import { Link } from 'react-router-dom';

interface DraftItem {
  id: string;
  title: string;
  description: string;
  edited: string;
  icon: string;
}

export default function DraftsGrid({ drafts }: { drafts: DraftItem[] }) {
  const getIcon = (icon: string) => {
    switch (icon) {
      case 'description': return 'description';
      case 'gavel': return 'gavel';
      case 'contract': return 'contract';
      default: return 'description';
    }
  };

  return (
    <section className="pt-4 border-t border-outline-variant">
      <div className="flex justify-between items-end mb-4">
        <h3 className="font-headline-sm text-headline-sm text-primary">Recent Drafts</h3>
        <div className="flex gap-2">
          <button className="p-1 border border-outline-variant rounded hover:bg-surface-container transition-colors text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">grid_view</span></button>
          <button className="p-1 border border-outline-variant rounded bg-surface hover:bg-surface-container transition-colors text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">view_list</span></button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {drafts?.map((d) => (
          <Link to={`/drafts/${d.id}`} key={d.id} className="group bg-surface-container-lowest border border-outline-variant rounded-lg p-4 hover:border-primary transition-colors cursor-pointer relative overflow-hidden shadow-sm">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-start justify-between mb-3">
              <span className="material-symbols-outlined text-secondary text-[28px]">{getIcon(d.icon)}</span>
              <button className="text-outline hover:text-primary"><span className="material-symbols-outlined text-[18px]">more_vert</span></button>
            </div>
            <h4 className="font-medium text-body-md text-primary line-clamp-2 mb-1">{d.title}</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1 mb-3">{d.description}</p>
            <div className="flex items-center gap-2 text-[11px] text-outline font-label-md uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px]">update</span>
              Edited {d.edited}
            </div>
          </Link>
        ))}
        <div className="group bg-surface border border-outline-variant border-dashed rounded-lg p-4 hover:border-primary hover:bg-surface-container-lowest transition-colors cursor-pointer flex flex-col items-center justify-center text-center min-h-[140px]">
          <span className="material-symbols-outlined text-outline group-hover:text-primary mb-2 text-[32px]">add_circle</span>
          <h4 className="font-medium text-body-md text-on-surface-variant group-hover:text-primary">Start New Draft</h4>
        </div>
      </div>
    </section>
  );
}