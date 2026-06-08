import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../../stores/useChatStore';
import { sendMessage } from '../../api/chat';
import { useCaseStore } from '../../stores/useCaseStore';
import CitationPill from './CitationPill';
import { useCitations } from '../../hooks/useCitations';

export default function ChatBar({ caseId }: { caseId: string }) {
  const { messages, addMessage, isLoading, setLoading } = useChatStore();
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const { citationText, fetchCitation } = useCitations();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = { id: Date.now().toString(), role: 'user' as const, content: input, timestamp: new Date().toISOString() };
    addMessage(userMsg);
    setInput('');
    setLoading(true);
    try {
      const response = await sendMessage(caseId, input);
      const assistantMsg = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: response.reply,
        citations: response.citations,
        timestamp: new Date().toISOString(),
      };
      addMessage(assistantMsg);
    } catch (e) {
      addMessage({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, something went wrong.',
        timestamp: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCitationResolve = async (citation: string) => {
    await fetchCitation(citation);
    // Could show a tooltip with citationText
  };

  return (
    <div className="flex flex-col w-full max-w-[800px]">
      <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-lg max-w-[80%] ${msg.role === 'user' ? 'bg-primary text-on-primary' : 'bg-surface border border-outline-variant'}`}>
              <p className="font-body-sm text-body-sm">{msg.content}</p>
              {msg.citations?.map((c: string, i: number) => (
                <CitationPill key={i} citation={c} onResolve={handleCitationResolve} />
              ))}
            </div>
          </div>
        ))}
        {isLoading && <div className="text-center text-on-surface-variant">Thinking...</div>}
        <div ref={endRef} />
      </div>
      <div className="relative">
        <textarea
          className="w-full p-4 pr-12 border border-outline-variant rounded-lg bg-surface text-body-md font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none shadow-sm"
          placeholder="Ask about precedents, ask for drafting suggestions, or probe the analysis..."
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <button
          onClick={handleSend}
          disabled={isLoading}
          className="absolute right-3 bottom-3 p-1.5 bg-primary text-on-primary rounded hover:bg-tertiary transition-colors flex items-center justify-center disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[18px]">send</span>
        </button>
      </div>
    </div>
  );
}