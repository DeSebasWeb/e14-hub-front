import { Clock } from 'lucide-react';
import { useProcesados } from '../../hooks/useCobertura.ts';

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = Date.now();
  const diff = now - date.getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return 'ahora';
  if (mins < 60) return `hace ${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `hace ${hours}h`;
  const days = Math.floor(hours / 24);
  return `hace ${days}d`;
}

const tipoBadge: Record<string, string> = {
  SENADO: 'bg-blue-100 text-blue-700',
  CAMARA: 'bg-amber-100 text-amber-700',
  PRESIDENTE: 'bg-emerald-100 text-emerald-700',
};

export default function RecentActivity() {
  const { data: procesados, isLoading } = useProcesados();

  if (isLoading || !procesados || procesados.length === 0) return null;

  const items = procesados.slice(0, 10);

  return (
    <div className="animate-fade-in rounded-lg border border-gray-100 bg-white shadow-card">
      <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3">
        <Clock size={16} className="text-gray-400" />
        <h3 className="text-sm font-semibold text-gray-700">Actividad Reciente</h3>
      </div>
      <div className="divide-y divide-gray-50">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between px-4 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">Mesa {item.numeroMesa}</p>
              <p className="truncate text-xs text-gray-500">
                {item.nomMipio}, {item.nomDepto}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tipoBadge[item.tipo] ?? 'bg-gray-100 text-gray-600'}`}>
                {item.tipo}
              </span>
              <span className="text-[11px] tabular-nums text-gray-400">{timeAgo(item.recibidoAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
