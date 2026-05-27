export type TaskStatus =
  | 'idle'
  | 'received'
  | 'understanding'
  | 'processing'
  | 'partialReady'
  | 'validating'
  | 'needConfirm'
  | 'background'
  | 'paused'
  | 'failed'
  | 'completed'
  | 'cancelled';

export interface TimelineNode {
  second: number;
  status: TaskStatus;
  activeStage: number;
  dynamicText: string;
  partialResult?: string;
  evidence?: string;
  hardwareStatus?: string;
  deviceStatus?: string;
  mapStatus?: string;
  actions?: string[];
  finalResult?: string;
  highlights?: string[];
}

export interface Scenario {
  id: string;
  name: string;
  type: 'software' | 'hardware';
  risk: 'low' | 'medium' | 'high';
  themeColor: string;
  taskTitle: string;
  userInput: string;
  aiUnderstanding: string;
  stages: string[];
  timeline: TimelineNode[];
}
