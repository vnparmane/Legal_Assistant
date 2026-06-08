import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getDraft } from '../api/drafts';
import EditorToolbar from '../components/draft-editor/EditorToolbar';
import DocumentCanvas from '../components/draft-editor/DocumentCanvas';
import CitationSidebar from '../components/draft-editor/CitationSidebar';
import { useDraftStore } from '../stores/useDraftStore';

export default function DraftEditorPage() {
  const { draftId } = useParams<{ draftId: string }>();
  const setDraft = useDraftStore((s) => s.setDraft);

  const { data: draft } = useQuery({
    queryKey: ['draft', draftId],
    queryFn: () => getDraft(draftId!),
    enabled: !!draftId,
    onSuccess: (data) => setDraft(data),
  });

  return (
    <div className="flex-1 flex flex-col h-screen bg-surface-bright">
      <EditorToolbar draftTitle={draft?.title} />
      <div className="flex-1 flex overflow-hidden">
        <DocumentCanvas content={draft?.content} />
        <CitationSidebar draftId={draftId!} caseId={draft?.caseId} />
      </div>
    </div>
  );
}