import DashboardSubPage from "@/components/dashboardSubPage";

export default function TaxLiabilitiesPage() {
  return (
    <DashboardSubPage
      eyebrow="Other Ledgers"
      title="Tax Liabilities"
      description="Static tax liability schedule for future tax posting and remittance workflows."
      backHref="/otherLedgerSection"
      backLabel="Back to Other Ledgers"
      metrics={[
        { label: "Pending Tax", value: "$34,210.50", note: "Current liabilities", icon: "receipt_long", tone: "danger" },
        { label: "Due This Month", value: "$18,500.00", note: "Remittance queue", icon: "event_upcoming", tone: "warning" },
        { label: "Cleared", value: "$9,200.00", note: "Posted payments", icon: "verified", tone: "success" },
      ]}
      table={{
        title: "Tax Schedule",
        columns: ["Ledger", "Category", "Due Date", "Amount", "Status"],
        rows: [
          ["Sales Tax", "Output Tax", "Oct 25, 2023", "$18,500.00", "Due"],
          ["Withholding Tax", "Supplier Tax", "Oct 30, 2023", "$8,420.50", "Pending"],
          ["Vehicle Token Tax", "Fleet Tax", "Nov 05, 2023", "$7,290.00", "Scheduled"],
        ],
      }}
    />
  );
}
