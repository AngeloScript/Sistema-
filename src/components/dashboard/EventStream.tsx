'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';
import { Activity, CheckCircle2, AlertTriangle, AlertOctagon } from 'lucide-react';
import { useEffect, useState } from 'react';

export function EventStream() {
    const tasks = useStore((state) => state.tasks);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // Flatten and sort audit logs
    const allLogs = tasks.flatMap(t => t.auditLog?.map(log => ({ ...log, taskTitle: t.title })) || [])
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, 10);

    const icons = {
        INFO: <Activity className="h-4 w-4 text-sky-500" />,
        SUCCESS: <CheckCircle2 className="h-4 w-4 text-green-500" />,
        WARNING: <AlertTriangle className="h-4 w-4 text-amber-500" />,
        ERROR: <AlertOctagon className="h-4 w-4 text-red-500" />,
    };

    return (
        <Card className="col-span-1 md:col-span-1 h-full">
            <CardHeader>
                <CardTitle>System Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <ScrollArea className="h-[300px] px-6 pb-4">
                    <div className="space-y-4">
                        {allLogs.length === 0 && <div className="text-sm text-gray-500">No activity yet.</div>}
                        {allLogs.map((log) => (
                            <div key={log.id} className="flex items-start gap-4 text-sm border-l-2 border-slate-100 pl-4 py-1">
                                <div className="mt-1">
                                    {icons[log.type as keyof typeof icons]}
                                </div>
                                <div className="grid gap-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-slate-700">{log.actor}</span>
                                        <span className="text-slate-400 text-xs">
                                            {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                                        </span>
                                    </div>
                                    <p className="text-slate-600">
                                        {log.action} <span className="text-slate-400">on {log.taskTitle}</span>
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
