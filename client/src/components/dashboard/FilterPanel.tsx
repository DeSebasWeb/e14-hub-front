import { LayoutGrid, FileText, Building2, Crown } from 'lucide-react';
import { TipoE14 } from '../../types/api.ts';
import type { LucideIcon } from 'lucide-react';

const tipoOptions: { label: string; value: TipoE14 | undefined; icon: LucideIcon }[] = [
  { label: 'Todos', value: undefined, icon: LayoutGrid },
  { label: 'Senado', value: TipoE14.SENADO, icon: FileText },
  { label: 'Cámara', value: TipoE14.CAMARA, icon: Building2 },
  { label: 'Presidente', value: TipoE14.PRESIDENTE, icon: Crown },
];

interface FilterPanelProps {
  tipo: TipoE14 | undefined;
  onTipoChange: (tipo: TipoE14 | undefined) => void;
}

export default function FilterPanel({ tipo, onTipoChange }: FilterPanelProps) {
  return (
    <div className="rounded-lg border border-gray-100 bg-white p-4 shadow-card">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Tipo E-14</h3>
      <div className="flex flex-col gap-1.5">
        {tipoOptions.map((opt) => {
          const active = tipo === opt.value;
          return (
            <button
              key={opt.label}
              onClick={() => onTipoChange(opt.value)}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                active
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <opt.icon size={16} className={active ? 'text-white/80' : 'text-gray-400'} />
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
