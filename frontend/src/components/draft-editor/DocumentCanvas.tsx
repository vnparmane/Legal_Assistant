import { useState, useRef, useEffect } from 'react';

interface DocumentCanvasProps {
  initialContent?: string;
  onContentChange: (content: string) => void;
}

export default function DocumentCanvas({ initialContent, onContentChange }: DocumentCanvasProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [aiToolbarVisible, setAiToolbarVisible] = useState(false);

  useEffect(() => {
    if (editorRef.current && initialContent) {
      editorRef.current.innerHTML = initialContent;
    }
  }, [initialContent]);

  const handleInput = () => {
    if (editorRef.current) {
      onContentChange(editorRef.current.innerHTML);
    }
  };

  const handleMouseUp = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 10) {
      setAiToolbarVisible(true);
    } else {
      setAiToolbarVisible(false);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto bg-surface-container-low p-8 flex justify-center relative">
      {aiToolbarVisible && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm px-4 py-2 flex items-center gap-4 z-10">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[18px]">magic_button</span>
            <span className="font-label-md text-label-md">Nyay AI</span>
          </div>
          <div className="w-px h-4 bg-outline-variant"></div>
          <button className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Expand</button>
          <button className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Summarize</button>
          <button className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Cite</button>
        </div>
      )}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onMouseUp={handleMouseUp}
        className="bg-surface-container-lowest w-full max-w-[850px] min-h-[1056px] border border-outline-variant shadow-sm px-16 py-20 font-body-lg text-body-lg text-on-background relative outline-none"
        suppressContentEditableWarning
      >
        <h1 className="font-headline-lg text-headline-lg mb-8 text-center uppercase tracking-widest">In the Supreme Court of India</h1>
        <p className="text-center font-body-md text-body-md text-on-surface-variant mb-12">New Delhi, Original Jurisdiction</p>
        <div className="flex justify-between mb-8">
          <div><p className="font-bold">Writ Petition (Civil) No. 402 of 2024</p></div>
        </div>
        <div className="flex justify-between items-center mb-12 font-bold">
          <div className="text-center w-5/12">
            <p>Ravi Sharma</p>
            <p className="font-normal text-on-surface-variant text-sm mt-1">...Petitioner</p>
          </div>
          <div className="text-center w-2/12"><p>Versus</p></div>
          <div className="text-center w-5/12">
            <p>Union of India</p>
            <p className="font-normal text-on-surface-variant text-sm mt-1">...Respondent</p>
          </div>
        </div>
        <h2 className="font-headline-md text-headline-md font-bold mb-4 text-center underline">Motion to Dismiss</h2>
        <p className="mb-4 leading-relaxed">
          The Respondent, Union of India, respectfully moves this Honorable Court to dismiss the Writ Petition...
        </p>
        {/* AI suggestion placeholder */}
        <p className="mb-4 leading-relaxed text-on-surface-variant">
          <span className="material-symbols-outlined text-primary text-[16px] inline-block align-text-bottom mr-1">edit_fix_auto</span>
          <em className="bg-primary-fixed-dim/30 px-1 ai-suggestion">AI Drafted: Furthermore, the Petitioner has not demonstrated any immediate or irreparable harm...</em>
        </p>
        {/* More content */}
      </div>
    </main>
  );
}