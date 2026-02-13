export type Status = 'BACKLOG' | 'IN_PROGRESS' | 'BLOCKED' | 'NEEDS_APPROVAL' | 'IN_REVIEW' | 'DONE';

export interface Squad {
  id: string;
  name: string;
  opinion: string;
  progress: number;
  members: string[]; // Agent IDs
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  squadId: string;
  status: 'IDLE' | 'WORKING' | 'PAUSED';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  squadId: string;
  agentId?: string;
  progress: number; // 0-100
  score?: number; // Quality score for gates
  dependencies?: string[]; // Task IDs
  roi: {
    estimatedTime: number; // hours
    actualTime: number; // hours
    costPerHour: number;
    savedTime: number; // hours
  };
  auditLog: AuditEvent[];
  chatThread?: ChatMessage[];
  updatedAt: string;
  workflowId?: string;
  currentStepId?: string;
}

export interface KPI {
  id: string;
  title: string;
  value: number | string;
  trend: number; // percentage
  history: { date: string; value: number }[];
  type: 'currency' | 'percentage' | 'number';
}

export interface WorkflowNode {
  id: string;
  label: string;
  type: 'task' | 'gate' | 'start' | 'end';
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'FAILED';
}

export interface Workflow {
  id: string;
  name: string;
  nodes: WorkflowNode[];
  edges: { id: string; source: string; target: string }[];
}

export interface AuditEvent {
  id: string;
  taskId: string;
  actor: 'system' | 'human' | string; // Agent ID or 'human'
  action: string;
  timestamp: string;
  type: 'INFO' | 'WARNING' | 'SUCCESS' | 'ERROR';
}

export interface ChatMessage {
  id: string;
  taskId: string;
  sender: 'human' | 'agent' | 'system';
  agentId?: string; // If sender is agent
  content: string;
  timestamp: string;
  type: 'TEXT' | 'PERMISSION_REQUEST';
  permissionRequest?: {
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    action: string;
  };
}

export interface GlobalChatMessage {
  id: string;
  sender: 'human' | 'system' | 'agent';
  content: string;
  timestamp: string;
  attachments?: { name: string; size: string; type: string }[];
}
