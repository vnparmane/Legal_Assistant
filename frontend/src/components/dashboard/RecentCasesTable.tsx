import { Link } from 'react-router-dom';

interface CaseItem {
  id: string;
  name: string;
  case_number: string;
  status: string;
  last_activity: string;
  last_activity_time: string;
}

export default function RecentCasesTable({ cases }: { cases: CaseItem[] }) {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface">
        <h3 className="font-headline-sm text-headline-sm text-primary">Recent Cases</h3>
        <button className="font-label-md text-label-md text-primary hover:underline">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-bright border-b border-outline-variant">
              <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant font-semibold">Case Name</th>
              <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant font-semibold">Status</th>
              <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant font-semibold">Last Activity</th>
              <th className="px-6 py-3 font-label-md text-label-md text-on-surface-variant font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="font-body-sm text-body-sm">
            {cases?.map((c) => (
              <tr key={c.id} className="border-b border-outline-variant hover:bg-surface-container-low transition-colors group cursor-pointer">
                <td className="px-6 py-4">
                  <div className="font-medium text-primary">{c.name}</div>
                  <div className="text-on-surface-variant font-citation text-citation mt-0.5">{c.case_number}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-surface-container border border-outline-variant font-label-md text-label-md text-primary ${c.status === 'Active' ? '' : 'text-on-surface-variant'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${c.status === 'Active' ? 'bg-emerald-500' : 'bg-outline'}`}></span> {c.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-on-surface-variant">
                  {c.last_activity}<br/><span className="text-[11px] text-outline">{c.last_activity_time}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link to={`/cases/${c.id}`} className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}