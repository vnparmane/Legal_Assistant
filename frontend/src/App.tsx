import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './pages/DashboardPage';
import CaseWorkspacePage from './pages/CaseWorkspacePage';
import ResearchWorkspacePage from './pages/ResearchWorkspacePage';
import DraftEditorPage from './pages/DraftEditorPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="cases/:caseId" element={<CaseWorkspacePage />} />
        <Route path="research/:judgmentId" element={<ResearchWorkspacePage />} />
        <Route path="drafts/:draftId" element={<DraftEditorPage />} />
      </Route>
    </Routes>
  );
}