import { SavedSimulationRecord, SimulationResult } from '../types/simulation';

const STORAGE_KEY = 'futurex_simulation_history_v1';
const MAX_HISTORY_ITEMS = 25;

export function loadSimulationHistory(): SavedSimulationRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as SavedSimulationRecord[];
  } catch {
    return [];
  }
}

export function saveSimulationToHistory(result: SimulationResult): SavedSimulationRecord[] {
  const existing = loadSimulationHistory();
  const record: SavedSimulationRecord = {
    id: result.id,
    createdAt: result.createdAt,
    title: result.input.title,
    category: result.input.category,
    timeHorizon: result.input.timeHorizon,
    riskTolerance: result.input.riskTolerance,
    riskScore: result.riskProfile.riskScore,
    opportunityScore: result.riskProfile.opportunityScore,
    result,
  };

  // Replace existing entry with same ID or prepend new entry
  const filtered = existing.filter((item) => item.id !== result.id);
  const updated = [record, ...filtered].slice(0, MAX_HISTORY_ITEMS);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Gracefully ignore storage quota errors
  }

  return updated;
}

export function deleteSimulationFromHistory(id: string): SavedSimulationRecord[] {
  const existing = loadSimulationHistory();
  const updated = existing.filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
  return updated;
}

export function clearSimulationHistory(): SavedSimulationRecord[] {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return [];
}
