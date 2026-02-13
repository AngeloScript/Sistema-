'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Agent, Task } from '@/types';
import { cn } from '@/lib/utils';
import { Briefcase, Zap, PauseCircle } from 'lucide-react';

interface AgentCardProps {
    agent: Agent;
    currentTask?: Task;
}

export function AgentCard({ agent, currentTask }: AgentCardProps) {
    const statusColors = {
        WORKING: 'bg-green-100 text-green-700 border-green-200',
        IDLE: 'bg-slate-100 text-slate-700 border-slate-200',
        PAUSED: 'bg-amber-100 text-amber-700 border-amber-200',
    };

    const statusIcons = {
        WORKING: <Zap className="w-3 h-3 mr-1" />,
        IDLE: <Briefcase className="w-3 h-3 mr-1" />,
        PAUSED: <PauseCircle className="w-3 h-3 mr-1" />,
    };

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                        <AvatarFallback className={cn(
                            "font-bold text-xs",
                            agent.squadId === 'squad-1' ? "bg-emerald-100 text-emerald-700" : "bg-sky-100 text-sky-700"
                        )}>
                            {agent.avatar || agent.name.substring(0, 2)}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-sm font-medium">{agent.name}</CardTitle>
                        <div className="text-xs text-muted-foreground">{agent.role}</div>
                    </div>
                </div>
                <Badge variant="outline" className={cn('text-[10px] font-medium h-5 px-2', statusColors[agent.status])}>
                    {statusIcons[agent.status]}
                    {agent.status}
                </Badge>
            </CardHeader>
            <CardContent>
                {currentTask ? (
                    <div className="mt-3 p-2 bg-slate-50 rounded border text-xs">
                        <div className="font-semibold text-slate-600 mb-1">Current Task:</div>
                        <div className="truncate text-slate-800" title={currentTask.title}>{currentTask.title}</div>
                        <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                            <span>{currentTask.progress}% done</span>
                            <span>{currentTask.priority}</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1 rounded-full mt-1 overflow-hidden">
                            <div className="bg-slate-400 h-full rounded-full" style={{ width: `${currentTask.progress}%` }} />
                        </div>
                    </div>
                ) : (
                    <div className="mt-3 p-4 bg-slate-50 rounded border border-dashed text-xs text-center text-slate-400">
                        No active task
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
