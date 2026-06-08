import { useQuery } from '@tanstack/react-query';
import { getRecentCases, getHearings, getDrafts } from '../api/cases';
import WelcomeBanner from '../components/dashboard/WelcomeBanner';
import RecentCasesTable from '../components/dashboard/RecentCasesTable';
import UpcomingHearings from '../components/dashboard/UpcomingHearings';
import DraftsGrid from '../components/dashboard/DraftsGrid';
import SearchBar from '../components/dashboard/SearchBar';

export default function DashboardPage() {
  const { data: cases } = useQuery({ queryKey: ['recentCases'], queryFn: getRecentCases });
  const { data: hearings } = useQuery({ queryKey: ['hearings'], queryFn: getHearings });
  const { data: drafts } = useQuery({ queryKey: ['drafts'], queryFn: getDrafts });

  return (
    <div className="flex-1 overflow-y-auto p-margin-desktop">
      <div className="max-w-container-max mx-auto space-y-8">
        <WelcomeBanner hearingsCount={hearings?.length ?? 0} draftsCount={drafts?.length ?? 0} />
        <SearchBar />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-8">
            <RecentCasesTable cases={cases} />
          </div>
          <div className="lg:col-span-4">
            <UpcomingHearings hearings={hearings} />
          </div>
        </div>
        <DraftsGrid drafts={drafts} />
      </div>
    </div>
  );
}