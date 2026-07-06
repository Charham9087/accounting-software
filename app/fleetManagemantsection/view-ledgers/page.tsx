import DashboardSubPage from "@/components/dashboardSubPage";

export default function FleetLedgersPage() {
  return (
    <DashboardSubPage
      eyebrow="Fleet"
      title="Fleet Ledgers"
      description="Vehicle, transporter, and trip ledger overview for fleet accounting."
      backHref="/fleetManagemantsection"
      backLabel="Back to Fleet Overview"
      actions={[{ label: "Export Report", icon: "download", primary: true }]}
      metrics={[
        { label: "Owned Vehicles", value: "28", note: "Active records", icon: "local_shipping" },
        { label: "Rented Vehicles", value: "12", note: "Third-party units", icon: "rv_hookup" },
        { label: "Pending Tax", value: "3", note: "Needs review", icon: "receipt_long", tone: "warning" },
      ]}
      table={{
        title: "Fleet Ledger Records",
        columns: ["Vehicle", "Transporter", "Trip Ledger", "Tax", "Status"],
        rows: [
          ["TRK-9021", "Owned Fleet", "FL-3001", "$1,240.00", "Active"],
          ["RNT-4451", "Global Logistics Ltd.", "FL-3002", "$980.00", "Pending Tax"],
          ["RNT-5532", "United Transport", "FL-3003", "$760.00", "Active"],
          ["TRK-9024", "Owned Fleet", "FL-3004", "$0.00", "Maintenance"],
        ],
      }}
    />
  );
}
