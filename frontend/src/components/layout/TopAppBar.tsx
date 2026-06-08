import { useLocation, Link } from 'react-router-dom';

export default function TopAppBar() {
  const location = useLocation();
  const isCaseWorkspace = location.pathname.includes('/cases/');
  const isResearch = location.pathname.includes('/research/');
  const isDraft = location.pathname.includes('/drafts/');

  return (
    <header className="flex justify-between items-center h-16 px-margin-desktop w-full shrink-0 bg-surface-container-lowest border-b border-outline-variant z-40">
      {/* Left section - contextual title */}
      <div className="flex items-center gap-4">
        {isCaseWorkspace && (
          <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1">
            Cases <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">State v. RK Enterprises</span>
          </span>
        )}
        {isResearch && (
          <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1">
            Research <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">K.S. Puttaswamy v. Union of India</span>
          </span>
        )}
        {isDraft && (
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">description</span>
            <input
              className="font-headline-sm text-headline-sm font-semibold text-primary bg-transparent border-none p-0 focus:ring-0 min-w-[300px]"
              defaultValue="Draft_Motion_To_Dismiss_v2"
            />
            <span className="bg-surface-container-high text-on-surface-variant font-label-md text-label-md px-2 py-1 rounded-sm text-[10px]">
              Unsaved changes
            </span>
          </div>
        )}
        {!isCaseWorkspace && !isResearch && !isDraft && (
          <span className="font-headline-sm text-headline-sm text-primary">Dashboard</span>
        )}
      </div>

      {/* Center: sub-navigation (only on Case Workspace) */}
      {isCaseWorkspace && (
        <nav className="hidden lg:flex items-end h-full gap-8">
          {['Summary', 'Analysis', 'Chat', 'Judgments'].map((tab) => (
            <Link
              key={tab}
              to={`#${tab.toLowerCase()}`}
              className={`font-label-md text-label-md h-full flex items-end pb-2 ${
                tab === 'Analysis' // simulate active based on current, ideally use hash or state
                  ? 'text-primary border-b-2 border-primary font-semibold'
                  : 'text-on-surface-variant hover:text-primary transition-colors'
              }`}
            >
              {tab}
            </Link>
          ))}
        </nav>
      )}

      {/* Right actions */}
      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-DEFAULT transition-colors">
          <span className="material-symbols-outlined">history</span>
        </button>
        <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-DEFAULT transition-colors relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <button className="ml-2 px-4 py-1.5 border border-outline-variant text-primary font-label-md text-label-md rounded-DEFAULT hover:bg-surface-container transition-colors flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px]">share</span>
          Share
        </button>
      </div>
    </header>
  );
}