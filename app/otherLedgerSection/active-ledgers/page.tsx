import DashboardSubPage from "@/components/dashboardSubPage";

export default function ActiveOtherLedgersPage() {
  return (
    <DashboardSubPage
      eyebrow="Other Ledgers"
      title="Active Ledgers"
      description="Secondary account listing prepared for backend balances and journal entries."
      backHref="/otherLedgerSection"
      backLabel="Back to Other Ledgers"
      actions={[{ label: "New Ledger", href: "/otherLedgerSection/new-ledger", icon: "add", primary: true }]}
      metrics={[
        { label: "Operating Expenses", value: "$142,500", note: "Current period", icon: "account_balance_wallet" },
        { label: "Fuel Logs", value: "12,450 L", note: "Total volume logged", icon: "local_gas_station" },
        { label: "Tax Liabilities", value: "$34,210", note: "Pending remittance", icon: "receipt_long", tone: "danger" },
      ]}
      table={{
        title: "Active Ledger Records",
        columns: ["Ledger Name", "Category", "Balance", "Last Entry", "Status"],
        rows: [
          ["Office Rent", "Operating Expense", "$12,000.00", "Oct 01, 2023", "Active"],
          ["Staff Salaries", "Payroll", "$85,400.00", "Sep 28, 2023", "Active"],
          ["Utility Bills", "Operating Expense", "$3,250.75", "Oct 05, 2023", "Active"],
          ["Vehicle Insurance", "Liability", "$24,000.00", "Jan 15, 2023", "Active"],
        ],
      }}
    />
  );
}
