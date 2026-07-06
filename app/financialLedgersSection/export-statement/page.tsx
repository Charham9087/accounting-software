import DashboardSubPage from "@/components/dashboardSubPage";

export default function ExportStatementPage() {
  return (
    <DashboardSubPage
      eyebrow="Financial Ledgers"
      title="Export Statement"
      description="Statement preview page with date, account, and format selections prepared for backend export."
      backHref="/financialLedgersSection"
      backLabel="Back to Financial Ledgers"
      actions={[{ label: "Generate Preview", icon: "download", primary: true }]}
      fields={[
        { label: "Statement Type", placeholder: "Bank / business ledger", icon: "article" },
        { label: "Account", placeholder: "Select account", icon: "account_balance" },
        { label: "Start Date", placeholder: "From", icon: "event" },
        { label: "End Date", placeholder: "To", icon: "event" },
      ]}
      table={{
        title: "Statement Preview",
        columns: ["Date", "Reference", "Debit", "Credit", "Balance"],
        rows: [
          ["Oct 01, 2023", "Opening Balance", "$0.00", "$0.00", "$1,245,600.00"],
          ["Oct 08, 2023", "Sales Receipt", "$0.00", "$88,200.00", "$1,333,800.00"],
          ["Oct 12, 2023", "Supplier Payment", "$42,500.00", "$0.00", "$1,291,300.00"],
        ],
      }}
    />
  );
}
