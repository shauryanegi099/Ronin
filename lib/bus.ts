// tiny event bus to decouple state actions from ephemeral UI fx (toast, confetti, rank-up)
type Handler = (payload?: unknown) => void;
const map: Record<string, Handler[]> = {};

export const bus = {
  on(ev: string, h: Handler): () => void {
    (map[ev] = map[ev] || []).push(h);
    return () => { map[ev] = (map[ev] || []).filter((x) => x !== h); };
  },
  emit(ev: string, payload?: unknown): void {
    (map[ev] || []).forEach((h) => h(payload));
  },
};

export interface ConfettiPayload { x: number; y: number; }
