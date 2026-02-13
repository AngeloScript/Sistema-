
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Task } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { CheckCircle2, AlertOctagon, Info, AlertTriangle } from 'lucide-react';

interface TaskTimelineProps {
    task: Task;
}

export function TaskTimeline({ task }: TaskTimelineProps) {
    const icons = {
        INFO: <Info className="h-4 w-4 text-sky-500" />,
        SUCCESS: <CheckCircle2 className="h-4 w-4 text-green-500" />,
        WARNING: <AlertTriangle className="h-4 w-4 text-amber-500" />,
        ERROR: <AlertOctagon className="h-4 w-4 text-red-500" />,
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Audit Log</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative border-l border-slate-200 ml-3 space-y-6 pb-2">
                    {task.auditLog?.length === 0 && <div className="text-sm text-gray-500 pl-6">No logs available.</div>}

                    {task.auditLog?.slice().reverse().map((log) => (
                        <div key={log.id} className="ml-6 relative">
                            <span className="absolute -left-[31px] top-0 bg-white border border-slate-200 rounded-full p-1">
                                {icons[log.type as keyof typeof icons]}
                            </span>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <h4 className="text-sm font-semibold text-slate-800">{log.action}</h4>
                                <span className="text-xs text-slate-400">
                                    {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Performed by <span className="font-medium text-slate-700">{log.actor}</span>
                            </p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
