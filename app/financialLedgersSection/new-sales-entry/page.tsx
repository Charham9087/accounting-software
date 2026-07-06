import DashboardSubPage from "@/components/dashboardSubPage";

export default function NewSalesEntryPage() {
  return (
    <DashboardSubPage
      eyebrow="Financial Ledgers"
      title="New Sales Entry"
      description="UI-only ledger posting screen for future sales journal integration."
      backHref="/financialLedgersSection"
      backLabel="Back to Financial Ledgers"
      actions={[{ label: "Post Preview", icon: "add", primary: true }]}
      fields={[
        { label: "Account", placeholder: "Select ledger account", icon: "account_balance" },
        { label: "Reference", placeholder: "Invoice or voucher number", icon: "tag" },
        { label: "Debit", placeholder: "Debit amount", icon: "south_west" },
        { label: "Credit", placeholder: "Credit amount", icon: "north_east" },
        { label: "Bank", placeholder: "Select bank", icon: "account_balance_wallet" },
        { label: "Remarks", placeholder: "Entry notes", icon: "notes" },
      ]}
      metrics={[
        { label: "Entry Total", value: "$0.00", note: "Balanced preview", icon: "balance" },
        { label: "Bank Impact", value: "$0.00", note: "Not posted", icon: "payments" },
        { label: "Status", value: "Draft", note: "Backend pending", icon: "edit_note" },
      ]}
    />
  );
}
