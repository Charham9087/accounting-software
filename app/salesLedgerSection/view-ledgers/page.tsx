import DashboardSubPage from "@/components/dashboardSubPage";

export default function SalesLedgersPage() {
  return (
    <DashboardSubPage
      eyebrow="Sales"
      title="View Sales Ledgers"
      description="Customer ledger listing and statement preview for the sales team."
      backHref="/salesLedgerSection"
      backLabel="Back to Sales Dashboard"
      actions={[
        { label: "New Sale", href: "/salesLedgerSection/new-sale", icon: "add", primary: true },
        { label: "Export", icon: "download" },
      ]}
      metrics={[
        { label: "Active Customers", value: "24", note: "Ledger accounts", icon: "groups" },
        { label: "Receivables", value: "$188,500", note: "Open balances", icon: "payments", tone: "warning" },
        { label: "Cleared Today", value: "$88,200", note: "Posted entries", icon: "verified", tone: "success" },
      ]}
      table={{
        title: "Customer Ledger Records",
        description: "Static UI table ready for backend ledger entries.",
        columns: ["Customer", "Ledger Code", "Debit", "Credit", "Balance"],
        rows: [
          ["Apex Energy", "SL-1001", "$45,000.00", "$0.00", "$45,000.00"],
          ["Nexus Gas", "SL-1002", "$125,000.00", "$0.00", "$125,000.00"],
          ["Global Propane", "SL-1003", "$88,000.00", "$88,000.00", "$0.00"],
          ["City Gas Co.", "SL-1004", "$18,500.00", "$0.00", "$18,500.00"],
        ],
      }}
    />
  );
}
