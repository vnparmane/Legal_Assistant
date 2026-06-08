import { create } from 'zustand';

interface DraftState {
  draftId: string | null;
  title: string;
  content: any; // Tiptap JSON
  citations: any[];
  setDraft: (draft: any) => void;
  updateContent: (content: any) => void;
}

export const useDraftStore = create<DraftState>((set) => ({
  draftId: null,
  title: '',
  content: null,
  citations: [],
  setDraft: (draft) =>
    set({
      draftId: draft.id,
      title: draft.title,
      content: draft.content,
      citations: draft.citations,
    }),
  updateContent: (content) => set({ content }),
}));