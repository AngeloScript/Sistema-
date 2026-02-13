'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function GateList() {
    const { tasks } = useStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const pendingGates = tasks.filter(t => t.status === 'NEEDS_APPROVAL' || t.status === 'IN_REVIEW');

    return (
        <Card className="col-span-1">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Pending Gates</CardTitle>
                <Badge variant="secondary">{pendingGates.length} Pending</Badge>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {pendingGates.length === 0 && (
                        <div className="text-sm text-gray-500 py-4 text-center bg-slate-50 rounded">
                            All systems go. No pending gates.
                        </div>
                    )}
                    {pendingGates.map((task) => (
                        <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg bg-slate-50/50 hover:bg-slate-100/50 transition">
                            <div className="space-y-1">
                                <p className="text-sm font-semibold leading-none">{task.title}</p>
                                <p className="text-xs text-muted-foreground">{task.squadId}</p>
                            </div>
                            <Button size="sm" variant="outline" asChild>
                                <Link href={`/tasks/${task.id}`}>
                                    Review <ArrowRight className="ml-2 h-3 w-3" />
                                </Link>
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
