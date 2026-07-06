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
        { label: "Statement Type", placeholder: "Select statement type", icon: "article", options: ["Bank Statement", "Business Ledger", "Customer Ledger", "Supplier Ledger", "Fleet Ledger"] },
        { label: "Account", placeholder: "Select account", icon: "account_balance", options: ["HBL Main Account", "Meezan Bank", "Apex Energy", "Titan Mfg Inc.", "Fleet Ledger"] },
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
