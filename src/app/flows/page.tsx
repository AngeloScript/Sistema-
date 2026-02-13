'use client';

import { WorkflowGraph } from '@/components/workflow/WorkflowGraph';
import { useStore } from '@/store/useStore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';

export default function WorkflowsPage() {
    const { workflows } = useStore();
    const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>('');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (workflows.length > 0) {
            setSelectedWorkflowId(workflows[0].id);
        }
    }, [workflows]);

    if (!mounted) return null;

    const currentWorkflow = workflows.find(w => w.id === selectedWorkflowId) || workflows[0];

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">System Workflows</h2>
                <p className="text-muted-foreground mt-1">
                    Visualizing the autonomous process chains and quality gates.
                </p>
            </div>

            <Tabs value={selectedWorkflowId} onValueChange={setSelectedWorkflowId} className="space-y-4">
                <TabsList>
                    {workflows.map(wf => (
                        <TabsTrigger key={wf.id} value={wf.id}>{wf.name}</TabsTrigger>
                    ))}
                </TabsList>

                {workflows.map(wf => (
                    <TabsContent key={wf.id} value={wf.id} className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-4">
                            <Card className="col-span-1 border-none shadow-none bg-transparent">
                                <div className="space-y-4">
                                    <CardTitle className="text-lg">{wf.name}</CardTitle>
                                    <CardDescription>
                                        This workflow handles the end-to-end process from initiation to completion.
                                        Includes {wf.nodes.filter(n => n.type === 'gate').length} quality gates.
                                    </CardDescription>

                                    <div className="space-y-2 pt-4">
                                        <h4 className="text-sm font-medium text-slate-500 uppercase">Current Status</h4>
                                        <div className="flex flex-col gap-2">
                                            {wf.nodes.map(node => (
                                                <div key={node.id} className="flex justify-between text-sm items-center p-2 rounded bg-white border">
                                                    <span>{node.label}</span>
                                                    <Badge variant={node.status === 'COMPLETED' ? 'default' : 'outline'} className="text-[10px]">
                                                        {node.status}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                            <div className="col-span-3">
                                <WorkflowGraph workflow={wf} />
                            </div>
                        </div>
                    </TabsContent>
                ))}
            </Tabs>

        </div>
    );
}
