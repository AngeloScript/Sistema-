'use client';

import {
    ReactFlow,
    useNodesState,
    useEdgesState,
    Controls,
    Background,
    MiniMap,
    BackgroundVariant
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { FunnelNode } from '@/components/funnel/FunnelNode';
import { Button } from '@/components/ui/button';
import { Save, Wand2 } from 'lucide-react';
import { toast } from 'sonner';

const nodeTypes = {
    funnelNode: FunnelNode,
};

const initialNodes = [
    {
        id: '1',
        type: 'funnelNode',
        position: { x: 250, y: 0 },
        data: {
            label: 'Landing Page',
            category: 'Awareness',
            type: 'source',
            stats: { views: '12.5k', clicks: '4.2k', conversion: 33 },
            dropoff: 67
        }
    },
    {
        id: '2',
        type: 'funnelNode',
        position: { x: 250, y: 250 },
        data: {
            label: 'Product Demo',
            category: 'Consideration',
            type: 'process',
            stats: { views: '4.2k', clicks: '1.8k', conversion: 42 },
            dropoff: 58
        }
    },
    {
        id: '3',
        type: 'funnelNode',
        position: { x: 250, y: 500 },
        data: {
            label: 'Checkout',
            category: 'Conversion',
            type: 'target',
            stats: { views: '1.8k', clicks: '950', conversion: 52 },
            dropoff: 48
        }
    },
];

const initialEdges = [
    { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
    { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
];

export default function FunnelPage() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    const handleSave = () => {
        toast.success("Funnel configuration saved successfully!");
    };

    const handleOptimize = () => {
        toast.info("AI Optimization", {
            description: "Analyzing conversion paths and suggesting improvements..."
        });
    };

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col space-y-4">
            <div className="flex justify-between items-center px-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-zinc-900">Sales Funnel Builder</h2>
                    <p className="text-zinc-500">Drag and drop nodes to design your customer journey.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="border-zinc-200" onClick={handleOptimize}>
                        <Wand2 className="w-4 h-4 mr-2 text-purple-500" />
                        AI Optimize
                    </Button>
                    <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                        <Save className="w-4 h-4 mr-2" />
                        Save Funnel
                    </Button>
                </div>
            </div>

            <div className="flex-1 border rounded-xl overflow-hidden bg-zinc-50 shadow-inner relative">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={nodeTypes}
                    fitView
                    attributionPosition="bottom-right"
                >
                    <Background variant={BackgroundVariant.Dots} gap={12} size={1} color="#cbd5e1" />
                    <Controls className="bg-white border-zinc-200 shadow-sm" />
                    <MiniMap className="bg-white border-zinc-200" />
                </ReactFlow>
            </div>
        </div>
    );
}
