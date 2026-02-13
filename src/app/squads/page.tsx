'use client';

import { SquadCard } from '@/components/squad/SquadCard';
import { useStore } from '@/store/useStore';
import { useEffect, useState } from 'react';

export default function SquadsPage() {
    const { squads, agents, tasks } = useStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Squads</h2>
                    <p className="text-muted-foreground mt-1">
                        Overview of autonomous units and their current sentiment.
                    </p>
                </div>
            </div>

            <div className="grid gap-6">
                {squads.map(squad => {
                    const squadMembers = agents.filter(a => a.squadId === squad.id);
                    const squadTasks = tasks.filter(t => t.squadId === squad.id);

                    return (
                        <SquadCard
                            key={squad.id}
                            squad={squad}
                            members={squadMembers}
                            tasks={squadTasks}
                        />
                    );
                })}
            </div>
        </div>
    );
}
