import DashboardSubPage from "@/components/dashboardSubPage";

export default function SalesOutstandingPaymentsPage() {
  return (
    <DashboardSubPage
      eyebrow="Sales"
      title="Outstanding Payments"
      description="Receivable follow-up queue with invoice aging and customer balances."
      backHref="/salesLedgerSection"
      backLabel="Back to Sales Dashboard"
      actions={[{ label: "Export Aging", icon: "download", primary: true }]}
      metrics={[
        { label: "Total Overdue", value: "$213,000", note: "Needs follow-up", icon: "warning", tone: "danger" },
        { label: "Due This Week", value: "$45,000", note: "2 invoices", icon: "event_upcoming", tone: "warning" },
        { label: "Cleared", value: "$88,000", note: "Latest batch", icon: "task_alt", tone: "success" },
      ]}
      table={{
        title: "Payment Aging",
        columns: ["Customer", "Invoice", "Due Date", "Amount", "Status"],
        rows: [
          ["Nexus Gas", "Inv-LPG-4030", "Oct 19, 2023", "$125,000.00", "Overdue"],
          ["Global Propane", "Inv-LPG-4032", "Oct 22, 2023", "$88,000.00", "Overdue"],
          ["Apex Energy", "Inv-LPG-4031", "Oct 29, 2023", "$45,000.00", "Due Soon"],
        ],
      }}
    />
  );
}
