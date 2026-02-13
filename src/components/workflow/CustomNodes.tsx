'use client';

import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Circle, XCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const statusColors = {
    PENDING: 'bg-slate-100 border-slate-200 text-slate-500',
    ACTIVE: 'bg-blue-50 border-blue-200 text-blue-700 ring-2 ring-blue-100',
    COMPLETED: 'bg-green-50 border-green-200 text-green-700',
    FAILED: 'bg-red-50 border-red-200 text-red-700',
};

const statusIcons = {
    PENDING: <Circle className="w-4 h-4" />,
    ACTIVE: <Circle className="w-4 h-4 animate-pulse fill-blue-500" />,
    COMPLETED: <CheckCircle2 className="w-4 h-4" />,
    FAILED: <XCircle className="w-4 h-4" />,
};

export function TaskNode({ data }: { data: any }) {
    return (
        <Card className={cn("w-[200px] shadow-sm transition-all", statusColors[data.status as keyof typeof statusColors])}>
            <Handle type="target" position={Position.Top} className="!bg-slate-300" />
            <CardContent className="p-3 text-center">
                <div className="flex justify-center mb-2">
                    {statusIcons[data.status as keyof typeof statusIcons]}
                </div>
                <div className="font-semibold text-sm">{data.label}</div>
                <div className="text-[10px] uppercase tracking-wide mt-1 opacity-70">Task</div>
            </CardContent>
            <Handle type="source" position={Position.Bottom} className="!bg-slate-300" />
        </Card>
    );
}

export function GateNode({ data }: { data: any }) {
    return (
        <Card className={cn("w-[180px] shadow-md border-amber-200 bg-amber-50",
            data.status === 'COMPLETED' ? 'border-green-200 bg-green-50' : ''
        )}>
            <Handle type="target" position={Position.Top} className="!bg-amber-400" />
            <CardContent className="p-2 flex flex-col items-center">
                <ShieldCheck className={cn("w-6 h-6 mb-1", data.status === 'COMPLETED' ? 'text-green-600' : 'text-amber-600')} />
                <div className="font-bold text-xs uppercase text-amber-800">{data.label}</div>
                {data.status === 'ACTIVE' && <Badge variant="destructive" className="mt-2 text-[10px] h-5">Action Required</Badge>}
            </CardContent>
            <Handle type="source" position={Position.Bottom} className="!bg-amber-400" />
        </Card>
    );
}

export function StartNode({ data }: { data: any }) {
    return (
        <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-slate-900 mb-2" />
            <div className="text-xs font-bold text-slate-500 uppercase">Start</div>
            <Handle type="source" position={Position.Bottom} className="!opacity-0" />
        </div>
    );
}

export function EndNode({ data }: { data: any }) {
    return (
        <div className="flex flex-col items-center">
            <Handle type="target" position={Position.Top} className="!opacity-0" />
            <div className="w-4 h-4 rounded-full border-2 border-slate-900 mt-2" />
            <div className="text-xs font-bold text-slate-500 uppercase">End</div>
        </div>
    );
}
