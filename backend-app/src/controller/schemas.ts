export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "inprogress" | "completed";

export interface CreateTaskDTO {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string; // DD/MM/YYYY
  reminderDate?: string; // ISO 8601
  emailReminder?: boolean;
  popupReminder?: boolean;
  assignee?: number;
  projectId?: number;
  accountId?: number;
  messageId?: number;
  recurringType?: "Daily" | "Weekly" | "Monthly" | "Yearly";
  recurringFrequency?: number;
}
