'use client';

import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowDown, Users, MousePointerClick, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FunnelNodeData {
    label: string;
    category: string;
    type: 'source' | 'process' | 'target';
    stats: {
        views: string;
        clicks: string;
        conversion: number;
    };
    dropoff: number;
}

export function FunnelNode({ data }: { data: FunnelNodeData }) {
    return (
        <Card className={cn(
            "w-[280px] shadow-xl border-t-4 transition-all hover:scale-105",
            data.type === 'source' ? "border-t-sky-500" :
                data.type === 'process' ? "border-t-amber-500" : "border-t-emerald-500"
        )}>
            <Handle type="target" position={Position.Top} className="!bg-zinc-400 !w-3 !h-3" />

            <CardHeader className="p-4 pb-2 bg-zinc-50/50">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-bold text-zinc-800 uppercase tracking-wider">{data.label}</CardTitle>
                    <Badge variant="outline" className="bg-white text-[10px]">{data.category}</Badge>
                </div>
            </CardHeader>

            <Separator />

            <CardContent className="p-4 grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col items-center">
                    <span className="text-[10px] text-zinc-400 uppercase font-medium mb-1">Views</span>
                    <div className="flex items-center text-zinc-700 font-bold">
                        <Users className="w-3 h-3 mr-1 text-sky-500" />
                        {data.stats.views}
                    </div>
                </div>

                <div className="flex flex-col items-center border-l border-zinc-100">
                    <span className="text-[10px] text-zinc-400 uppercase font-medium mb-1">Clicks</span>
                    <div className="flex items-center text-zinc-700 font-bold">
                        <MousePointerClick className="w-3 h-3 mr-1 text-amber-500" />
                        {data.stats.clicks}
                    </div>
                </div>

                <div className="flex flex-col items-center border-l border-zinc-100">
                    <span className="text-[10px] text-zinc-400 uppercase font-medium mb-1">Conv.</span>
                    <div className="flex items-center text-emerald-600 font-bold">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {data.stats.conversion}%
                    </div>
                </div>
            </CardContent>

            {/* Conversion Rate Indicator */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center shadow-lg">
                <ArrowDown className="w-3 h-3 mr-1" />
                {data.dropoff}% Dropoff
            </div>

            <Handle type="source" position={Position.Bottom} className="!bg-zinc-400 !w-3 !h-3" />
        </Card>
    );
}
