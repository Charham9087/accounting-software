import DashboardSubPage from "@/components/dashboardSubPage";

export default function OtherLedgerNewEntryPage() {
  return (
    <DashboardSubPage
      eyebrow="Other Ledgers"
      title="New Ledger Entry"
      description="UI-only journal entry screen for expenses, payroll, liabilities, fuel logs, and adjustments."
      backHref="/otherLedgerSection"
      backLabel="Back to Other Ledgers"
      actions={[{ label: "Post Preview", icon: "edit_note", primary: true }]}
      metrics={[
        { label: "Entry Total", value: "$0.00", note: "Draft amount", icon: "payments" },
        { label: "Ledger Impact", value: "Pending", note: "Not posted", icon: "receipt_long", tone: "warning" },
        { label: "Status", value: "Draft", note: "Backend pending", icon: "pending_actions" },
      ]}
      fields={[
        { label: "Ledger", placeholder: "Select ledger", icon: "receipt_long", options: ["Office Rent", "Staff Salaries", "Utility Bills", "Vehicle Insurance", "Maintenance Supplies"] },
        { label: "Entry Type", placeholder: "Select entry type", icon: "category", options: ["Expense", "Payroll", "Liability", "Fuel Log", "Adjustment"] },
        { label: "Reference", placeholder: "Voucher / bill no.", icon: "tag" },
        { label: "Amount", placeholder: "Enter amount", icon: "payments" },
        { label: "Payment Bank", placeholder: "Select bank", icon: "account_balance", options: ["HBL Main Account", "Meezan Operations Account", "UBL Main Account", "Cash in Hand"] },
        { label: "Remarks", placeholder: "Entry notes", icon: "notes" },
      ]}
      sideTitle="Posting Flow"
      sideItems={["Choose ledger and type", "Capture voucher details", "Backend will post journal lines later"]}
    />
  );
}