'use client';

import { useParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, Calendar, GripVertical } from 'lucide-react';
import { StatusBadge } from '@/components/custom/StatusBadge';
import { TaskChat } from '@/components/task/TaskChat';
import { TaskROI } from '@/components/task/TaskROI';
import { TaskTimeline } from '@/components/task/TaskTimeline';
import { format } from 'date-fns';

export default function TaskDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { tasks, agents, updateTaskProgress, updateTaskStatus } = useStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const task = tasks.find(t => t.id === params.id);
    const agent = agents.find(a => a.id === task?.agentId);

    if (!task) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center">
                <h2 className="text-2xl font-bold text-slate-800">Task Not Found</h2>
                <p className="text-slate-500 mb-4">The task you are looking for does not exist or has been removed.</p>
                <Button onClick={() => router.back()}>Go Back</Button>
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-10">
            {/* Header */}
            <div className="flex flex-col gap-4">
                <Button variant="ghost" size="sm" className="w-fit text-slate-500 -ml-2" onClick={() => router.back()}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
                </Button>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b pb-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h1 className="text-3xl font-bold text-slate-900">{task.title}</h1>
                            <Badge variant="outline" className="text-xs uppercase tracking-wide px-2 py-0.5 h-6">
                                {task.priority} Priority
                            </Badge>
                        </div>
                        <p className="text-lg text-slate-500 max-w-3xl">{task.description}</p>
                        <div className="flex items-center gap-4 text-sm text-slate-400 pt-2">
                            <div className="flex items-center gap-1">
                                <GripVertical className="w-4 h-4" />
                                ID: <span className="font-mono text-slate-600">{task.id}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                Updated: <span className="font-medium text-slate-600">{format(new Date(task.updatedAt), 'PPP p')}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 min-w-[200px]">
                        <StatusBadge status={task.status} className="text-sm px-3 py-1 mb-2" />
                        <div className="w-full space-y-1">
                            <div className="flex justify-between text-xs font-medium text-slate-600">
                                <span>Progress</span>
                                <span>{task.progress}%</span>
                            </div>
                            <Progress value={task.progress} className="h-2" />
                        </div>
                        <div className="flex items-center gap-2 mt-2 bg-slate-100 p-2 rounded-lg w-full">
                            <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-white text-slate-700 font-bold text-xs border">
                                    {agent?.avatar || agent?.name.substring(0, 2)}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold text-slate-700">{agent?.name || 'Unassigned'}</span>
                                <span className="text-[10px] text-slate-500 uppercase">{agent?.role}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="bg-slate-100 p-1 rounded-lg">
                    <TabsTrigger value="overview">Overview & Chat</TabsTrigger>
                    <TabsTrigger value="roi">ROI Analysis</TabsTrigger>
                    <TabsTrigger value="timeline">Audit Timeline</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="md:col-span-2">
                            <TaskChat task={task} agent={agent} />
                        </div>
                        <div className="space-y-6">
                            <div className="bg-slate-50 p-4 rounded-lg border space-y-4">
                                <h3 className="font-semibold text-sm uppercase text-slate-500">Quick Actions</h3>
                                <div className="grid gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="justify-start"
                                        onClick={() => updateTaskStatus(task.id, 'IN_REVIEW')}
                                        disabled={task.progress < 100}
                                    >
                                        Request Review
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="justify-start"
                                        onClick={() => updateTaskStatus(task.id, 'DONE')}
                                        disabled={task.status !== 'IN_REVIEW'}
                                    >
                                        Mark as Done
                                    </Button>
                                    <div className="border-t my-2" />
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-slate-600">Update Progress</label>
                                        <div className="flex gap-2">
                                            <Button variant="secondary" size="sm" className="flex-1" onClick={() => updateTaskProgress(task.id, Math.max(0, task.progress - 10))}>-10%</Button>
                                            <Button variant="secondary" size="sm" className="flex-1" onClick={() => updateTaskProgress(task.id, Math.min(100, task.progress + 10))}>+10%</Button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                <h3 className="font-semibold text-sm text-blue-800 mb-2">Agent Insight</h3>
                                <p className="text-xs text-blue-600/80 leading-relaxed">
                                    Based on the current trajectory, this task is performing <strong>{task.roi?.savedTime ? 'above' : 'within'} expectations</strong>.
                                    The agent is confident in meeting the deadline.
                                </p>
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="roi">
                    <TaskROI task={task} />
                </TabsContent>

                <TabsContent value="timeline">
                    <TaskTimeline task={task} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
