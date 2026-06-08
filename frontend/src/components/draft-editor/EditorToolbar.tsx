import { useState } from 'react';

interface EditorToolbarProps {
  draftTitle: string;
  onExport: () => void;
  onSave: () => void;
  isSaving?: boolean;
}

export default function EditorToolbar({ draftTitle, onExport, onSave, isSaving }: EditorToolbarProps) {
  return (
    <header className="bg-surface-container-lowest border-b border-outline-variant h-14 flex items-center justify-between px-6 shrink-0 z-40 sticky top-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-on-surface-variant border-r border-outline-variant pr-4">
          <span className="material-symbols-outlined text-[18px]">folder</span>
          <span className="font-label-md text-label-md">Case: State v. Sharma</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">description</span>
          <input
            className="font-headline-sm text-headline-sm font-semibold text-primary bg-transparent border-none p-0 m-0 focus:ring-0 focus:outline-none min-w-[300px]"
            type="text"
            defaultValue={draftTitle}
          />
        </div>
        {isSaving ? (
          <span className="bg-surface-container-high text-on-surface-variant font-label-md text-label-md px-2 py-1 rounded-sm text-[10px]">Saving...</span>
        ) : (
          <span className="bg-surface-container-high text-on-surface-variant font-label-md text-label-md px-2 py-1 rounded-sm text-[10px]">Unsaved changes</span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 border border-outline-variant rounded p-1 bg-surface-container-lowest">
          <button className="p-1 hover:bg-surface-container rounded text-on-surface-variant" title="Bold"><span className="material-symbols-outlined text-[18px]">format_bold</span></button>
          <button className="p-1 hover:bg-surface-container rounded text-on-surface-variant" title="Italic"><span className="material-symbols-outlined text-[18px]">format_italic</span></button>
          <button className="p-1 hover:bg-surface-container rounded text-on-surface-variant" title="Underline"><span className="material-symbols-outlined text-[18px]">format_underlined</span></button>
          <div className="w-px h-4 bg-outline-variant mx-1"></div>
          <button className="p-1 hover:bg-surface-container rounded text-on-surface-variant" title="Align Left"><span className="material-symbols-outlined text-[18px]">format_align_left</span></button>
          <button className="p-1 hover:bg-surface-container rounded text-on-surface-variant" title="Align Center"><span className="material-symbols-outlined text-[18px]">format_align_center</span></button>
          <button className="p-1 hover:bg-surface-container rounded text-on-surface-variant" title="Align Right"><span className="material-symbols-outlined text-[18px]">format_align_right</span></button>
        </div>
        <button className="border border-outline-variant text-on-surface font-label-md text-label-md py-1.5 px-3 rounded hover:bg-surface-container transition-colors flex items-center gap-1">
          <span className="material-symbols-outlined text-[16px]">article</span>
          Templates
        </button>
        <button
          onClick={onExport}
          className="bg-primary text-on-primary font-label-md text-label-md py-1.5 px-4 rounded hover:bg-secondary transition-colors flex items-center gap-2"
        >
          Export
          <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
        </button>
      </div>
    </header>
  );
}