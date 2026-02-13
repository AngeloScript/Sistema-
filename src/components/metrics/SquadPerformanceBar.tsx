'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const data = [
    { name: 'Growth', tasks: 45, completed: 32 },
    { name: 'Content', tasks: 52, completed: 48 },
    { name: 'Sales', tasks: 28, completed: 25 },
    { name: 'Support', tasks: 65, completed: 60 },
];

export function SquadPerformanceBar() {
    return (
        <Card className="col-span-4 lg:col-span-2">
            <CardHeader>
                <CardTitle>Squad Performance</CardTitle>
                <CardDescription>Total Tasks vs. Completed Tasks</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-zinc-200" vertical={false} />
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', color: '#fff' }}
                            cursor={{ fill: 'transparent' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        <Bar dataKey="tasks" fill="#e4e4e7" radius={[4, 4, 0, 0]} name="Total Tasks" /> {/* Zinc-200 */}
                        <Bar dataKey="completed" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Completed" /> {/* Sky-500 */}
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
