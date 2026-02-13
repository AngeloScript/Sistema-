'use client';

import {
    ReactFlow,
    useNodesState,
    useEdgesState,
    Controls,
    Background,
    MiniMap,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { TaskNode, GateNode, StartNode, EndNode } from './CustomNodes';
import { Workflow } from '@/types';
import { useEffect, useCallback } from 'react';

const nodeTypes = {
    task: TaskNode,
    gate: GateNode,
    start: StartNode,
    end: EndNode,
};

interface WorkflowGraphProps {
    workflow: Workflow;
}

export function WorkflowGraph({ workflow }: WorkflowGraphProps) {
    // Transform workflow data to ReactFlow format
    const initialNodes = workflow.nodes.map((node, index) => ({
        id: node.id,
        type: node.type,
        position: { x: 250, y: index * 150 }, // Simple vertical layout
        data: { label: node.label, status: node.status },
    }));

    const initialEdges = workflow.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        animated: true,
        style: { stroke: '#94a3b8' },
    }));

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    // Update nodes when workflow prop changes
    useEffect(() => {
        setNodes(
            workflow.nodes.map((node, index) => ({
                id: node.id,
                type: node.type,
                position: { x: 250, y: index * 150 + 50 },
                data: { label: node.label, status: node.status },
            }))
        );
        setEdges(
            workflow.edges.map((edge) => ({
                id: edge.id,
                source: edge.source,
                target: edge.target,
                animated: true,
                style: { stroke: '#94a3b8' },
            }))
        );
    }, [workflow, setNodes, setEdges]);


    return (
        <div className="h-[600px] border rounded-lg bg-slate-50 overflow-hidden relative">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodeTypes={nodeTypes}
                fitView
                attributionPosition="bottom-left"
            >
                <Background gap={12} size={1} />
                <Controls />
            </ReactFlow>
        </div>
    );
}
