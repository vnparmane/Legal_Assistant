import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getJudgment } from '../api/research';
import DocumentStructure from '../components/research/DocumentStructure';
import DocumentViewer from '../components/research/DocumentViewer';
import ResearchNotesPanel from '../components/research/ResearchNotesPanel';

export default function ResearchWorkspacePage() {
  const { judgmentId } = useParams<{ judgmentId: string }>();
  const { data: judgment } = useQuery({
    queryKey: ['judgment', judgmentId],
    queryFn: () => getJudgment(judgmentId!),
    enabled: !!judgmentId,
  });

  if (!judgment) return <div>Loading...</div>;

  return (
    <main className="flex-1 flex overflow-hidden">
      <DocumentStructure sections={judgment.sections} />
      <DocumentViewer judgment={judgment} />
      <ResearchNotesPanel judgmentId={judgmentId!} />
    </main>
  );
}