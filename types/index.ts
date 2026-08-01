export type SpaceKind = "personal" | "family";

export interface SpaceRef {
  id: string;
  name: string;
  kind: SpaceKind;
}

export type TaskStatus = "todo" | "done" | "waiting" | "overdue";

export interface LifeTask {
  id: string;
  spaceId: string;
  title: string;
  status: TaskStatus;
  priority: "high" | "medium" | "low";
  time?: string;
}

export interface TrendPoint {
  label: string;
  primary: number;
  secondary?: number;
}

export interface FeatureSection {
  title: string;
  description: string;
  value?: string;
  status?: string;
}

export interface AiDemoParse {
  type: string;
  content: string;
  pending: string[];
}
