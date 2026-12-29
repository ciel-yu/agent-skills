import { FREE_MONTHLY_REMINDER_CAP, InvoiceRecord } from "./schema";

export async function postCreateInvoice(req: {
  workspaceId: string;
  clientEmail: string;
  amountCents: number;
  dueDateIso: string;
}, db: any): Promise<InvoiceRecord> {
  if (req.amountCents <= 0) throw new Error("Amount must be positive");
  return db.invoices.insert({ ...req, status: "sent", remindersSent: 0 });
}

export async function postSendOverdueReminder(req: {
  workspaceId: string;
  invoiceId: string;
}, db: any, postmarkClient: any) {
  const sentThisMonth = await db.reminders.countForWorkspaceMonth(req.workspaceId);
  if (sentThisMonth >= FREE_MONTHLY_REMINDER_CAP) {
    return { status: 402, error: "Monthly reminder limit reached" };
  }
  const invoice = await db.invoices.findById(req.invoiceId);
  if (!invoice || invoice.status === "paid") {
    return { status: 409, error: "Invoice is already paid or missing" };
  }
  await postmarkClient.sendEmail({
    to: invoice.clientEmail,
    subject: `Friendly reminder: Invoice ${invoice.id} is past due`,
  });
  await db.invoices.incrementReminders(invoice.id);
  return { status: 200, sent: true };
}

export async function postStripeWebhook(event: { type: string; invoiceId: string }, db: any) {
  if (event.type === "checkout.session.completed") {
    await db.invoices.updateStatus(event.invoiceId, "paid");
  }
  return { status: 200 };
}
