
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer, Tooltip } from 'recharts';

interface KPICardProps {
    title: string;
    value: string | number;
    trend: number;
    data: { value: number }[];
    type?: 'neutral' | 'good' | 'bad';
}

export function KPICard({ title, value, trend, data }: KPICardProps) {
    const isPositive = trend >= 0;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                {isPositive ? (
                    <ArrowUpRight className="h-4 w-4 text-green-500" />
                ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-500" />
                )}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                    <span className={cn('font-medium mr-1', isPositive ? 'text-green-500' : 'text-red-500')}>
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                    from last week
                </div>
                <div className="h-[40px] mt-3">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <Line
                                type="monotone"
                                dataKey="value"
                                stroke={isPositive ? '#22c55e' : '#ef4444'}
                                strokeWidth={2}
                                dot={false}
                            />
                            <Tooltip
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="rounded-lg border bg-background p-2 shadow-sm text-xs">
                                                <span className="font-bold">{payload[0].value?.toLocaleString()}</span>
                                            </div>
                                        )
                                    }
                                    return null
                                }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
