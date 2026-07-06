import DashboardSubPage from "@/components/dashboardSubPage";

export default function PurchaseLedgerPage() {
  return (
    <DashboardSubPage
      eyebrow="Purchase"
      title="Purchase Ledger"
      description="Supplier ledger records and purchase payment overview."
      backHref="/purchaseLedgerSection"
      backLabel="Back to Purchase Dashboard"
      actions={[
        { label: "New Purchase", href: "/purchaseLedgerSection/new-purchase", icon: "add", primary: true },
        { label: "Export", icon: "download" },
      ]}
      metrics={[
        { label: "Open Suppliers", value: "15", note: "Verified partners", icon: "store" },
        { label: "Payables", value: "$51,700", note: "Current outstanding", icon: "payments", tone: "warning" },
        { label: "In Transit", value: "520 MT", note: "Pending delivery", icon: "local_shipping" },
      ]}
      table={{
        title: "Supplier Ledger Records",
        columns: ["Supplier", "Ledger Code", "Purchases", "Paid", "Balance"],
        rows: [
          ["Titan Mfg Inc.", "PL-2201", "$12,500.00", "$0.00", "$12,500.00"],
          ["Oasis Energy Fleet", "PL-2202", "$15,200.00", "$8,000.00", "$7,200.00"],
          ["Delta Gas Suppliers", "PL-2203", "$24,800.00", "$0.00", "$24,800.00"],
          ["Apex Logistics", "PL-2204", "$12,100.00", "$4,900.00", "$7,200.00"],
        ],
      }}
    />
  );
}
