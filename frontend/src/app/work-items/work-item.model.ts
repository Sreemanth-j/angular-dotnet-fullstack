export interface WorkItem {
  id: string;
  title: string;
  createdAtUtc: string;
  isCompleted: boolean;
}

export interface CreateWorkItemRequest {
  title: string;
}
