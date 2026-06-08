import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopAppBar from './TopAppBar';

export default function MainLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-background font-body-md">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopAppBar />
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}