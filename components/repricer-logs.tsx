'use client';

import { ShieldCheck, Terminal, Send } from 'lucide-react';

export interface LogEntry {
  id: string;
  time: string;
  type: 'alert' | 'action' | 'tg';
  text: string;
}

export function RepricerLogs({
  logs,
  savedTotal,
}: {
  logs: LogEntry[];
  savedTotal: number;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-950/15 px-3.5 py-2.5">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
            Сохранено маржи (демо)
          </div>
          <div className="text-xl font-bold text-white">
            +{savedTotal} ₽
          </div>
        </div>
        <ShieldCheck className="h-6 w-6 text-emerald-400/80" />
      </div>

      <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/70 p-3">
        <div className="mb-2 flex items-center gap-1.5 border-b border-slate-800 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <Terminal className="h-3.5 w-3.5 text-sky-400" />
          <span>API Worker & TG Alerts</span>
        </div>
        <div className="flex h-56 flex-col gap-2 overflow-y-auto pr-1 font-mono text-[11px]">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`shrink-0 rounded-lg border px-2.5 py-2 ${
                log.type === 'alert'
                  ? 'border-rose-500/30 bg-rose-950/25 text-rose-200'
                  : log.type === 'tg'
                  ? 'border-sky-500/30 bg-sky-950/25 text-sky-200'
                  : 'border-emerald-500/30 bg-emerald-950/25 text-emerald-200'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] opacity-70">
                <span>{log.time}</span>
                {log.type === 'tg' && (
                  <span className="flex items-center gap-1 text-sky-400">
                    <Send className="h-2.5 w-2.5" /> TG Push
                  </span>
                )}
              </div>
              <div className="mt-1 leading-snug">{log.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
