
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Task } from '@/types';
import { DollarSign, Clock, TrendingUp, Zap } from 'lucide-react';

interface TaskROIProps {
    task: Task;
}

export function TaskROI({ task }: TaskROIProps) {
    const { roi } = task;
    const cost = roi.actualTime * roi.costPerHour;
    const savings = roi.savedTime * roi.costPerHour; // Approximate savings value
    const efficiency = roi.estimatedTime > 0 ? ((roi.estimatedTime - roi.actualTime) / roi.estimatedTime) * 100 : 0;

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${cost.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">{roi.actualTime}h @ ${roi.costPerHour}/h</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{roi.savedTime}h</div>
                    <p className="text-xs text-muted-foreground">vs manual execution</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Value Generated</CardTitle>
                    <TrendingUp className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-green-600">${savings.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">Estimated impact</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Efficiency Lift</CardTitle>
                    <Zap className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{Math.round(efficiency)}%</div>
                    <p className="text-xs text-muted-foreground">Faster than estimate</p>
                </CardContent>
            </Card>
        </div>
    );
}
