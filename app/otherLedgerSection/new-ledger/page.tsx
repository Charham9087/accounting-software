import DashboardSubPage from "@/components/dashboardSubPage";

export default function NewOtherLedgerPage() {
  return (
    <DashboardSubPage
      eyebrow="Other Ledgers"
      title="New Ledger"
      description="UI-only secondary ledger setup for expenses, payroll, liability, and inventory categories."
      backHref="/otherLedgerSection"
      backLabel="Back to Other Ledgers"
      actions={[{ label: "Save Ledger", icon: "add", primary: true }]}
      fields={[
        { label: "Ledger Name", placeholder: "Enter ledger name", icon: "receipt_long" },
        { label: "Category", placeholder: "Select category", icon: "category", options: ["Operating Expense", "Payroll", "Liability", "Inventory", "Fuel Log", "Tax"] },
        { label: "Opening Balance", placeholder: "Enter amount", icon: "payments" },
        { label: "Entry Date", placeholder: "Select date", icon: "event" },
        { label: "Cost Center", placeholder: "Select cost center", icon: "business_center", options: ["Head Office", "Fleet Operations", "Border Operations", "Sales Desk", "Purchase Desk"] },
        { label: "Remarks", placeholder: "Ledger notes", icon: "notes" },
      ]}
    />
  );
}
