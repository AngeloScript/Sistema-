'use client';

import {
    ReactFlow,
    useNodesState,
    useEdgesState,
    Controls,
    Background,
    Position,
    Handle,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { useStore } from '@/store/useStore';
import { useEffect, useState } from 'react';

// Custom Org Node
const OrgNode = ({ data }: { data: any }) => {
    return (
        <Card className="w-[250px] shadow-lg border-t-4 border-t-emerald-500">
            <Handle type="target" position={Position.Top} className="!bg-slate-300" />
            <CardContent className="p-4 flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                    <AvatarFallback className="bg-slate-100 text-slate-700 font-bold">
                        {data.avatar || data.name.substring(0, 2)}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <div className="font-bold text-sm text-slate-900">{data.name}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">{data.role}</div>
                    {data.squad && <div className="text-[10px] text-emerald-600 mt-1 font-medium">{data.squad}</div>}
                </div>
            </CardContent>
            <Handle type="source" position={Position.Bottom} className="!bg-slate-300" />
        </Card>
    );
};

const nodeTypes = {
    org: OrgNode,
};

export default function OrgPage() {
    const { agents, squads } = useStore();
    const [mounted, setMounted] = useState(false);

    // Generate nodes/edges from store
    const initialNodes = [
        {
            id: 'ceo',
            type: 'org',
            position: { x: 400, y: 0 },
            data: { name: 'Orchestrator', role: 'Head of Operations', avatar: 'OR' },
        },
        ...squads.map((squad, i) => ({
            id: squad.id,
            type: 'org',
            position: { x: 100 + i * 600, y: 150 },
            data: { name: `${squad.name} Lead`, role: 'Squad Lead', avatar: 'SL' },
        })),
        ...agents.map((agent, i) => {
            const squadIndex = squads.findIndex(s => s.id === agent.squadId);
            const membersInSquad = agents.filter(a => a.squadId === agent.squadId);
            const memberIndex = membersInSquad.findIndex(a => a.id === agent.id);

            return {
                id: agent.id,
                type: 'org',
                position: { x: (squadIndex * 600) + (memberIndex * 260) - 100, y: 300 },
                data: { name: agent.name, role: agent.role, avatar: agent.avatar, squad: squads.find(s => s.id === agent.squadId)?.name },
            };
        })
    ];

    const initialEdges = [
        ...squads.map(s => ({ id: `e-ceo-${s.id}`, source: 'ceo', target: s.id, type: 'smoothstep', animated: true })),
        ...agents.map(a => ({ id: `e-${a.squadId}-${a.id}`, source: a.squadId, target: a.id, type: 'smoothstep', style: { stroke: '#cbd5e1' } })),
    ];

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="space-y-6 h-[calc(100vh-100px)]">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Organization Chart</h2>
                <p className="text-muted-foreground mt-1">
                    Hierarchy and agent distribution across squads.
                </p>
            </div>

            <div className="h-full border rounded-lg bg-slate-50 overflow-hidden relative shadow-inner">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={nodeTypes}
                    fitView
                    attributionPosition="bottom-left"
                >
                    <Background color="#94a3b8" gap={20} size={1} />
                    <Controls />
                </ReactFlow>
            </div>
        </div>
    );
}
