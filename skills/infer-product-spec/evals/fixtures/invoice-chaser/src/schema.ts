export type InvoiceStatus = "draft" | "sent" | "overdue" | "paid";

export interface Workspace {
  id: string;
  ownerEmail: string;
  // Unreferenced in routes/UI so far
  proTier?: boolean;
}

export interface InvoiceRecord {
  id: string;
  workspaceId: string;
  clientEmail: string;
  amountCents: number;
  dueDateIso: string;
  status: InvoiceStatus;
  remindersSent: number;
}

export const FREE_MONTHLY_REMINDER_CAP = 5;
