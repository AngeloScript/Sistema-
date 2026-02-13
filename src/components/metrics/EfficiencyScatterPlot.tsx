'use client';

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const data = [
    { x: 10, y: 30, z: 200, name: 'Task A' },
    { x: 30, y: 200, z: 260, name: 'Task B' },
    { x: 45, y: 100, z: 400, name: 'Task C' },
    { x: 50, y: 400, z: 280, name: 'Task D' },
    { x: 70, y: 150, z: 100, name: 'Task E' },
    { x: 100, y: 250, z: 500, name: 'Task F' },
];

export function EfficiencyScatterPlot() {
    return (
        <Card className="col-span-4 lg:col-span-2">
            <CardHeader>
                <CardTitle>Efficiency Analysis</CardTitle>
                <CardDescription>Time Saved vs. Complexity (Bubble Size = Value)</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid className="stroke-zinc-200" strokeDasharray="3 3" />
                        <XAxis type="number" dataKey="x" name="Complexity" unit="pts" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis type="number" dataKey="y" name="Time Saved" unit="h" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <ZAxis type="number" dataKey="z" range={[50, 400]} name="Value" unit="$" />
                        <Tooltip
                            cursor={{ strokeDasharray: '3 3' }}
                            contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        />
                        <Scatter name="Tasks" data={data} fill="#f59e0b" /> {/* Amber-500 */}
                    </ScatterChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
