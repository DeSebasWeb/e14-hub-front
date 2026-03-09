import type { LucideIcon } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp.ts';

interface StatCardProps {
  label: string;
  value: number;
  format?: (v: string) => string;
  decimals?: number;
  icon: LucideIcon;
  color?: 'primary' | 'green' | 'amber';
  delay?: number;
}

const colorMap = {
  primary: { icon: 'bg-primary-100 text-primary-600', value: 'text-primary-700' },
  green: { icon: 'bg-emerald-100 text-emerald-600', value: 'text-emerald-700' },
  amber: { icon: 'bg-amber-100 text-amber-600', value: 'text-amber-700' },
};

export default function StatCard({
  label,
  value,
  format,
  decimals = 0,
  icon: Icon,
  color = 'primary',
  delay = 0,
}: StatCardProps) {
  const animated = useCountUp(value, 1200, decimals);
  const display = format ? format(animated) : animated;
  const c = colorMap[color];

  return (
    <div
      className="animate-fade-in rounded-lg border border-gray-100 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-4">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${c.icon}`}>
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className={`mt-0.5 text-2xl font-bold tabular-nums ${c.value}`}>{display}</p>
        </div>
      </div>
    </div>
  );
}
