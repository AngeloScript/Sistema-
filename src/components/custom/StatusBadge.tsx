
import { Badge } from '@/components/ui/badge';
import { Status } from '@/types';
import { cn } from '@/lib/utils';
import { CheckCircle2, Circle, Clock, AlertTriangle, XCircle, ArrowUpCircle } from 'lucide-react';

interface StatusBadgeProps {
    status: Status;
    className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    const styles = {
        BACKLOG: 'bg-zinc-100 text-zinc-600 border-zinc-200 hover:bg-zinc-100',
        IN_PROGRESS: 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100',
        BLOCKED: 'bg-red-100 text-red-700 border-red-200 hover:bg-red-100',
        NEEDS_APPROVAL: 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100',
        IN_REVIEW: 'bg-sky-100 text-sky-700 border-sky-200 hover:bg-sky-100',
        DONE: 'bg-green-100 text-green-700 border-green-200 hover:bg-green-100',
    };

    const icons = {
        BACKLOG: <Circle className="w-3 h-3 mr-1" />,
        IN_PROGRESS: <Clock className="w-3 h-3 mr-1" />,
        BLOCKED: <XCircle className="w-3 h-3 mr-1" />,
        NEEDS_APPROVAL: <AlertTriangle className="w-3 h-3 mr-1" />,
        IN_REVIEW: <ArrowUpCircle className="w-3 h-3 mr-1" />,
        DONE: <CheckCircle2 className="w-3 h-3 mr-1" />,
    };

    return (
        <Badge variant="outline" className={cn('font-medium capitalize', styles[status], className)}>
            {icons[status]}
            {status.replace('_', ' ').toLowerCase()}
        </Badge>
    );
}
