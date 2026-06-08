import { create } from 'zustand';

interface WebSocketState {
  sockets: Record<string, WebSocket>;
  connect: (caseId: string) => WebSocket;
  disconnect: (caseId: string) => void;
}

export const useWebSocketStore = create<WebSocketState>((set, get) => ({
  sockets: {},
  connect: (caseId) => {
    const existing = get().sockets[caseId];
    if (existing && existing.readyState === WebSocket.OPEN) return existing;
    const ws = new WebSocket(`ws://localhost:8000/ws/cases/${caseId}/stream`);
    ws.onopen = () => console.log(`WebSocket connected for case ${caseId}`);
    ws.onerror = (err) => console.error('WS error', err);
    set((state) => ({ sockets: { ...state.sockets, [caseId]: ws } }));
    return ws;
  },
  disconnect: (caseId) => {
    const ws = get().sockets[caseId];
    if (ws) {
      ws.close();
      set((state) => {
        const { [caseId]: _, ...rest } = state.sockets;
        return { sockets: rest };
      });
    }
  },
}));