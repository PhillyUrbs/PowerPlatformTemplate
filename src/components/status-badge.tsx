import { STATUS_BADGE_CLASS, STATUS_LABEL } from '@/constants/expenseStatus';
import { cn } from '@/lib/utils';

export function StatusBadge({ status, className }: { status: number; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        STATUS_BADGE_CLASS[status] ?? 'bg-slate-100 text-slate-700',
        className,
      )}
    >
      {STATUS_LABEL[status] ?? `Status ${status}`}
    </span>
  );
}
