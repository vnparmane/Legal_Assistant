import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/useAuthStore';

export default function Sidebar() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const handleNewCase = () => {
    // Open file upload modal or trigger file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.docx,.png,.jpg';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        // You would import createCase from api and call it here, then navigate
        // For now placeholder
        import('../../api/cases').then(({ createCase }) => {
          createCase(formData).then((res) => navigate(`/cases/${res.case_id}`));
        });
      }
    };
    input.click();
  };

  return (
    <aside className="hidden md:flex flex-col h-screen w-sidebar-width shrink-0 bg-surface border-r border-outline-variant py-margin-desktop space-y-unit z-50">
      <div className="px-6 pb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined icon-fill">gavel</span>
        </div>
        <div>
          <h1 className="font-headline-md text-headline-md font-bold text-primary">Nyay AI</h1>
          <p className="font-label-md text-label-md text-on-surface-variant">Legal Intelligence</p>
        </div>
      </div>
      <div className="px-4 mb-6">
        <button
          onClick={handleNewCase}
          className="w-full bg-primary text-on-primary py-2 px-4 rounded-DEFAULT font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-tertiary transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          New Case File
        </button>
      </div>
      <nav className="flex-1 flex flex-col space-y-1 px-3 overflow-y-auto">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT transition-colors duration-200 ${
              isActive
                ? 'text-primary font-bold border-l-2 border-primary bg-surface-container-low opacity-90'
                : 'text-on-secondary-fixed-variant hover:text-primary hover:bg-surface-container'
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">dashboard</span>
          <span className="font-label-md text-label-md">Dashboard</span>
        </NavLink>
        <NavLink
          to="/cases"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT transition-colors duration-200 ${
              isActive
                ? 'text-primary font-bold border-l-2 border-primary bg-surface-container-low opacity-90'
                : 'text-on-secondary-fixed-variant hover:text-primary hover:bg-surface-container'
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">folder_open</span>
          <span className="font-label-md text-label-md">Cases</span>
        </NavLink>
        <NavLink
          to="/drafts"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT transition-colors duration-200 ${
              isActive
                ? 'text-primary font-bold border-l-2 border-primary bg-surface-container-low opacity-90'
                : 'text-on-secondary-fixed-variant hover:text-primary hover:bg-surface-container'
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">edit_note</span>
          <span className="font-label-md text-label-md">Drafts</span>
        </NavLink>
        <NavLink
          to="/research"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT transition-colors duration-200 ${
              isActive
                ? 'text-primary font-bold border-l-2 border-primary bg-surface-container-low opacity-90'
                : 'text-on-secondary-fixed-variant hover:text-primary hover:bg-surface-container'
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">history_edu</span>
          <span className="font-label-md text-label-md">Research</span>
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT transition-colors duration-200 ${
              isActive
                ? 'text-primary font-bold border-l-2 border-primary bg-surface-container-low opacity-90'
                : 'text-on-secondary-fixed-variant hover:text-primary hover:bg-surface-container'
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">settings</span>
          <span className="font-label-md text-label-md">Settings</span>
        </NavLink>
      </nav>
      <div className="px-3 mt-auto pt-4 border-t border-outline-variant">
        <NavLink
          to="/help"
          className="flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT text-on-secondary-fixed-variant hover:text-primary hover:bg-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">help</span>
          <span className="font-label-md text-label-md">Help Center</span>
        </NavLink>
        {user && (
          <div className="mt-4 px-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden shrink-0 border border-outline-variant">
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="font-label-md text-label-md text-primary">{user.name}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant text-[10px]">{user.title}</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}