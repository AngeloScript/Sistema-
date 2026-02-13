'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Squad, Agent, Task } from '@/types';
import { StatusBadge } from '@/components/custom/StatusBadge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface SquadCardProps {
    squad: Squad;
    members: Agent[];
    tasks: Task[];
}

export function SquadCard({ squad, members, tasks }: SquadCardProps) {
    const activeTasks = tasks.filter(t => t.status !== 'DONE' && t.status !== 'BACKLOG');
    const completedTasks = tasks.filter(t => t.status === 'DONE');
    const totalTasks = tasks.length;
    // Calculate real progress based on tasks if needed, or use squad.progress
    // Let's use squad.progress for the visualized bar as per prompt "barra de progresso do squad"

    return (
        <Card className="mb-6 overflow-hidden">
            <CardHeader className="bg-slate-50/50 pb-4 border-b">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <CardTitle className="text-xl flex items-center gap-2">
                            {squad.name}
                            <Badge variant="outline" className="ml-2 font-normal text-xs uppercase tracking-wider">
                                {members.length} Agents
                            </Badge>
                        </CardTitle>
                        <CardDescription className="line-clamp-2 max-w-2xl text-slate-500">
                            &quot;{squad.opinion}&quot;
                        </CardDescription>
                    </div>
                    <div className="flex items-center -space-x-2">
                        {members.map(agent => (
                            <Avatar key={agent.id} className="border-2 border-white w-8 h-8">
                                <AvatarFallback className="bg-slate-200 text-[10px] text-slate-600">
                                    {agent.avatar || agent.name.substring(0, 2).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                        ))}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="grid gap-6 md:grid-cols-3">
                    {/* Stats Column */}
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium text-slate-600">Squad Confidence</span>
                                <span className="font-bold">{squad.progress}%</span>
                            </div>
                            <Progress value={squad.progress} className="h-2" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-2">
                            <div className="p-3 bg-slate-50 rounded-lg border text-center">
                                <div className="text-2xl font-bold text-slate-900">{activeTasks.length}</div>
                                <div className="text-xs text-slate-500 font-medium uppercase">Active Tasks</div>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg border text-center">
                                <div className="text-2xl font-bold text-slate-900">{completedTasks.length}</div>
                                <div className="text-xs text-slate-500 font-medium uppercase">Completed</div>
                            </div>
                        </div>
                    </div>

                    {/* Tasks Column */}
                    <div className="col-span-2 space-y-3">
                        <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Recent Tasks</h4>
                        {tasks.slice(0, 3).map(task => (
                            <div key={task.id} className="flex items-center justify-between p-3 border rounded-md bg-white hover:bg-slate-50 transition group">
                                <div className="flex items-center gap-3">
                                    <StatusBadge status={task.status} className="w-[100px] justify-center text-[10px]" />
                                    <span className="text-sm font-medium text-slate-700 truncate max-w-[200px] md:max-w-[300px]">
                                        {task.title}
                                    </span>
                                </div>
                                <Button variant="ghost" size="sm" className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity" asChild>
                                    <Link href={`/tasks/${task.id}`}>View Details</Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
