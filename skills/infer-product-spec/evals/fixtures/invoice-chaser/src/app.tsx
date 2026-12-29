export function DashboardHeader({ workspaceName }: { workspaceName: string }) {
  return {
    title: "InvoiceChaser — Polite overdue follow-ups so solo studios get paid on time",
    workspaceName,
    nav: [
      { label: "Unpaid Invoices", href: "/invoices?status=overdue" },
      { label: "Reminder Log", href: "/reminders" },
      { label: "Billing Settings", href: "/settings/stripe" },
    ],
    primaryCta: { label: "New Invoice", href: "/invoices/new" },
  };
}
