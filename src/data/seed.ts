import { Agent, Squad, Task, KPI, Workflow, ChatMessage, AuditEvent } from '../types';

export const mockSquads: Squad[] = [
    {
        id: 'squad-1',
        name: 'Growth Squad',
        opinion: 'High confidence in Q1 targets due to new viral campaign performance.',
        progress: 78,
        members: ['agent-1', 'agent-2', 'agent-3'],
    },
    {
        id: 'squad-2',
        name: 'Product Squad',
        opinion: 'Facing some delays in the backend migration, but frontend is ahead of schedule.',
        progress: 45,
        members: ['agent-4', 'agent-5', 'agent-6'],
    },
];

export const mockAgents: Agent[] = [
    { id: 'agent-1', name: 'Marketing Wizard', role: 'Campaign Manager', squadId: 'squad-1', status: 'WORKING', avatar: 'MW' },
    { id: 'agent-2', name: 'Copy Chief', role: 'Copywriter', squadId: 'squad-1', status: 'IDLE', avatar: 'CC' },
    { id: 'agent-3', name: 'Data Analyst', role: 'Analytics', squadId: 'squad-1', status: 'WORKING', avatar: 'DA' },
    { id: 'agent-4', name: 'Dev One', role: 'Fullstack Dev', squadId: 'squad-2', status: 'WORKING', avatar: 'DO' },
    { id: 'agent-5', name: 'UX Pro', role: 'Designer', squadId: 'squad-2', status: 'PAUSED', avatar: 'UX' },
    { id: 'agent-6', name: 'QA Bot', role: 'Tester', squadId: 'squad-2', status: 'IDLE', avatar: 'QA' },
];

export const mockKPIs: KPI[] = [
    {
        id: 'kpi-1',
        title: 'Total Revenue',
        value: '$124,500',
        trend: 12.5,
        type: 'currency',
        history: Array.from({ length: 7 }, (_, i) => ({ date: `2024-02-${10 + i}`, value: 100000 + Math.random() * 30000 })),
    },
    {
        id: 'kpi-2',
        title: 'Active Users',
        value: '45.2k',
        trend: 5.2,
        type: 'number',
        history: Array.from({ length: 7 }, (_, i) => ({ date: `2024-02-${10 + i}`, value: 40000 + Math.random() * 6000 })),
    },
    {
        id: 'kpi-3',
        title: 'Customer Retention',
        value: '88%',
        trend: -1.2,
        type: 'percentage',
        history: Array.from({ length: 7 }, (_, i) => ({ date: `2024-02-${10 + i}`, value: 85 + Math.random() * 5 })),
    },
];

export const mockWorkflows: Workflow[] = [
    {
        id: 'wf-1',
        name: 'Campaign Launch',
        nodes: [
            { id: '1', label: 'Start', type: 'start', status: 'COMPLETED' },
            { id: '2', label: 'Draft Content', type: 'task', status: 'COMPLETED' },
            { id: '3', label: 'Approval Gate', type: 'gate', status: 'COMPLETED' },
            { id: '4', label: 'Publish', type: 'task', status: 'ACTIVE' },
            { id: '5', label: 'End', type: 'end', status: 'PENDING' },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4' },
            { id: 'e4-5', source: '4', target: '5' },
        ],
    },
    {
        id: 'wf-2',
        name: 'Feature Release',
        nodes: [
            { id: '1', label: 'Dev Complete', type: 'start', status: 'COMPLETED' },
            { id: '2', label: 'Code Review', type: 'task', status: 'COMPLETED' },
            { id: '3', label: 'QA Testing', type: 'task', status: 'FAILED' },
            { id: '4', label: 'Deploy', type: 'task', status: 'PENDING' },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2' },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4' },
        ],
    },
];

export const mockTasks: Task[] = [
    {
        id: 'task-1',
        title: 'Launch Q1 Campaign',
        description: 'Prepare and launch the marketing campaign for Q1 products.',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        squadId: 'squad-1',
        agentId: 'agent-1',
        progress: 65,
        roi: { estimatedTime: 40, actualTime: 25, costPerHour: 150, savedTime: 15 },
        auditLog: [
            { id: 'log-1', taskId: 'task-1', actor: 'system', action: 'Task created', timestamp: '2024-02-10T09:00:00Z', type: 'INFO' },
            { id: 'log-2', taskId: 'task-1', actor: 'agent-1', action: 'Draft completed', timestamp: '2024-02-11T14:30:00Z', type: 'SUCCESS' },
        ],
        updatedAt: '2024-02-13T10:00:00Z',
        workflowId: 'wf-1',
    },
    {
        id: 'task-2',
        title: 'Update Landing Page Copy',
        description: 'Refresh the copy on the main landing page to match the new brand voice.',
        status: 'DONE',
        priority: 'MEDIUM',
        squadId: 'squad-1',
        agentId: 'agent-2',
        progress: 100,
        roi: { estimatedTime: 10, actualTime: 4, costPerHour: 100, savedTime: 6 },
        auditLog: [],
        updatedAt: '2024-02-12T16:00:00Z',
    },
    {
        id: 'task-3',
        title: 'Analyze User Churn',
        description: 'Deep dive into user churn data for the last month.',
        status: 'BACKLOG',
        priority: 'LOW',
        squadId: 'squad-1',
        agentId: 'agent-3',
        progress: 0,
        roi: { estimatedTime: 20, actualTime: 0, costPerHour: 200, savedTime: 0 },
        auditLog: [],
        updatedAt: '2024-02-13T08:00:00Z',
    },
    {
        id: 'task-4',
        title: 'Migrate Database',
        description: 'Migrate the main database to the new serverless infrastructure.',
        status: 'BLOCKED',
        priority: 'HIGH',
        squadId: 'squad-2',
        agentId: 'agent-4',
        progress: 40,
        roi: { estimatedTime: 100, actualTime: 50, costPerHour: 180, savedTime: 0 },
        auditLog: [{ id: 'log-3', taskId: 'task-4', actor: 'system', action: 'Migration failed at 40%', timestamp: '2024-02-12T11:00:00Z', type: 'ERROR' }],
        updatedAt: '2024-02-12T11:00:00Z',
    },
    // ... more tasks can be added
];

export const mockVersions = [
    {
        chatThread: [
            { id: 'msg-1', taskId: 'task-1', sender: 'agent', agentId: 'agent-1', content: 'I have completed the draft for the campaign. Ready for review.', timestamp: '2024-02-11T14:30:00Z', type: 'TEXT' },
            { id: 'msg-2', taskId: 'task-1', sender: 'human', content: 'Looks good. What is the budget required for the ads?', timestamp: '2024-02-11T14:35:00Z', type: 'TEXT' },
            { id: 'msg-3', taskId: 'task-1', sender: 'agent', agentId: 'agent-1', content: 'I need to increase the daily budget to $500 to meet the reach targets. Do I have permission?', timestamp: '2024-02-11T14:36:00Z', type: 'PERMISSION_REQUEST', permissionRequest: { status: 'PENDING', action: 'Increase Budget to $500/day' } },
        ] as ChatMessage[],
    }
];

// Attach chat thread to task-1
mockTasks[0].chatThread = mockVersions[0].chatThread;
