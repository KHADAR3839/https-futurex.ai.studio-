import { ArrowUpRight, Clock, Trash2, X } from 'lucide-react';
import { SavedSimulationRecord } from '../types/simulation';

interface HistoryDrawerProps {
  isOpen: boolean;
  records: SavedSimulationRecord[];
  onClose: () => void;
  onSelectRecord: (record: SavedSimulationRecord) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onStartNew: () => void;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export function HistoryDrawer({
  isOpen,
  records,
  onClose,
  onSelectRecord,
  onDeleteRecord,
  onClearAll,
  onStartNew,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Simulation history">
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm cursor-pointer"
        aria-label="Close history panel"
      />

      {/* Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-[#060b18] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">Simulation History</h2>
            <p className="text-xs text-slate-400 tabular-nums">
              {records.length} saved {records.length === 1 ? 'run' : 'runs'} in browser storage
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
            aria-label="Close history"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {records.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400">
                <Clock className="h-5 w-5" />
              </div>
              <p className="font-display mt-4 text-base font-semibold text-white">
                No saved simulations yet
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Every decision you analyze is automatically saved locally so you can revisit and
                compare outcomes anytime.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartNew();
                }}
                className="mt-5 rounded-lg bg-blue-500/20 border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-blue-500/30 cursor-pointer"
              >
                Run your first simulation
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {records.map((rec) => (
                <div
                  key={rec.id}
                  className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-cyan-400/35"
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectRecord(rec);
                        onClose();
                      }}
                      className="flex-1 text-left cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                        <span className="text-cyan-300">{rec.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.timeHorizon}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatDate(rec.createdAt)}</span>
                      </div>
                      <p className="font-display mt-1.5 text-sm font-semibold text-white group-hover:text-cyan-200 transition-colors">
                        {rec.title}
                      </p>
                      <div className="mt-2.5 flex items-center gap-4 text-xs text-slate-400 font-mono tabular-nums">
                        <span>Risk: <strong className="text-rose-300">{rec.riskScore}</strong></span>
                        <span>Opportunity: <strong className="text-cyan-300">{rec.opportunityScore}</strong></span>
                      </div>
                    </button>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectRecord(rec);
                          onClose();
                        }}
                        className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-cyan-300 cursor-pointer"
                        aria-label={`Open ${rec.title}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(rec.id)}
                        className="rounded-md p-1.5 text-slate-500 hover:bg-slate-800 hover:text-rose-300 cursor-pointer"
                        aria-label={`Delete ${rec.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {records.length > 0 && (
          <div className="border-t border-slate-800/80 px-5 py-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-medium text-rose-300/90 hover:text-rose-200 transition-colors cursor-pointer"
            >
              Clear all history
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartNew();
              }}
              className="rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-700 transition-colors cursor-pointer"
            >
              New simulation
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
