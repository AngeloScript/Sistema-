'use client';

import { AgentCard } from '@/components/agent/AgentCard';
import { TasksTable } from '@/components/task/TasksTable';
import { useStore } from '@/store/useStore';
import { useEffect, useState } from 'react';

export default function AgentsPage() {
    const { agents, tasks, squads } = useStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            {/* Agents Grid */}
            <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Agents</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {agents.map(agent => {
                        const currentTask = tasks.find(t => t.agentId === agent.id && t.status === 'IN_PROGRESS');
                        return (
                            <AgentCard
                                key={agent.id}
                                agent={agent}
                                currentTask={currentTask}
                            />
                        );
                    })}
                </div>
            </div>

            {/* Tasks Table */}
            <div className="space-y-4 pt-4">
                <h3 className="text-xl font-semibold tracking-tight text-slate-700">All Tasks</h3>
                <TasksTable tasks={tasks} squads={squads} agents={agents} />
            </div>
        </div>
    );
}
