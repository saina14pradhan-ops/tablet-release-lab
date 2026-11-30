import { useSyncExternalStore } from "react";
import { DEFAULT_FORMULATION, type Formulation } from "./simulation";

interface LabState { current: Formulation; A: Formulation | null; B: Formulation | null }
const KEY = "formulens-state";
const initial: LabState = { current: DEFAULT_FORMULATION, A: null, B: null };
let state: LabState = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...initial, ...(JSON.parse(raw) as Partial<LabState>) };
  } catch { /* ignore */ }
}

export function setLab(patch: Partial<LabState>) {
  load();
  state = { ...state, ...patch };
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export function useLab(): LabState {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l); },
    () => { load(); return state; },
    () => initial,
  );
}
