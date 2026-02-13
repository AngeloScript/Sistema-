import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Agent, Squad, Task, KPI, Workflow, AuditEvent, ChatMessage, GlobalChatMessage } from '../types';
import { mockAgents, mockKPIs, mockSquads, mockTasks, mockWorkflows } from '../data/seed';

interface AppState {
    squads: Squad[];
    agents: Agent[];
    tasks: Task[];
    kpis: KPI[];
    workflows: Workflow[];
    globalChat: GlobalChatMessage[];

    // Actions
    updateTaskStatus: (taskId: string, status: Task['status']) => void;
    updateTaskProgress: (taskId: string, progress: number) => void;
    addAuditLog: (taskId: string, log: Omit<AuditEvent, 'id' | 'timestamp'>) => void;
    addChatMessage: (taskId: string, message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
    updatePermission: (taskId: string, messageId: string, status: 'APPROVED' | 'REJECTED') => void;
    addGlobalChatMessage: (message: Omit<GlobalChatMessage, 'id' | 'timestamp'>) => void;
    resetData: () => void;
}

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            squads: mockSquads,
            agents: mockAgents,
            tasks: mockTasks,
            kpis: mockKPIs,
            workflows: mockWorkflows,
            globalChat: [],

            updateTaskStatus: (taskId, status) =>
                set((state) => ({
                    tasks: state.tasks.map((t) =>
                        t.id === taskId ? { ...t, status, updatedAt: new Date().toISOString() } : t
                    ),
                })),

            updateTaskProgress: (taskId, progress) =>
                set((state) => ({
                    tasks: state.tasks.map((t) =>
                        t.id === taskId ? { ...t, progress, updatedAt: new Date().toISOString() } : t
                    ),
                })),

            addAuditLog: (taskId, log) =>
                set((state) => ({
                    tasks: state.tasks.map((t) =>
                        t.id === taskId
                            ? {
                                ...t,
                                auditLog: [
                                    ...t.auditLog,
                                    {
                                        ...log,
                                        id: `log-${Date.now()}`,
                                        timestamp: new Date().toISOString(),
                                    },
                                ],
                            }
                            : t
                    ),
                })),

            addChatMessage: (taskId, message) =>
                set((state) => ({
                    tasks: state.tasks.map((t) =>
                        t.id === taskId
                            ? {
                                ...t,
                                chatThread: [
                                    ...(t.chatThread || []),
                                    {
                                        ...message,
                                        id: `msg-${Date.now()}`,
                                        timestamp: new Date().toISOString(),
                                    },
                                ],
                            }
                            : t
                    ),
                })),

            updatePermission: (taskId, messageId, status) => {
                const { addAuditLog } = get();

                set((state) => ({
                    tasks: state.tasks.map((t) => {
                        if (t.id !== taskId) return t;

                        const updatedThread = t.chatThread?.map((msg) => {
                            if (msg.id !== messageId || !msg.permissionRequest) return msg;
                            return {
                                ...msg,
                                permissionRequest: {
                                    ...msg.permissionRequest,
                                    status,
                                },
                            };
                        });

                        return { ...t, chatThread: updatedThread };
                    }),
                }));

                // Add audit log
                addAuditLog(taskId, {
                    taskId,
                    actor: 'human',
                    action: `Permission ${status}: ${status === 'APPROVED' ? 'Granted' : 'Denied'}`,
                    type: status === 'APPROVED' ? 'SUCCESS' : 'WARNING',
                });
            },

            addGlobalChatMessage: (message) =>
                set((state) => ({
                    globalChat: [
                        ...state.globalChat,
                        {
                            ...message,
                            id: `gmsg-${Date.now()}`,
                            timestamp: new Date().toISOString(),
                        },
                    ],
                })),

            resetData: () => set({
                squads: mockSquads,
                agents: mockAgents,
                tasks: mockTasks,
                kpis: mockKPIs,
                workflows: mockWorkflows,
                globalChat: [],
            })
        }),
        {
            name: 'gs-dashboard-storage',
        }
    )
);
