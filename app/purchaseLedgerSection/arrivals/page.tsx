import DashboardSubPage from "@/components/dashboardSubPage";

export default function PurchaseArrivalsPage() {
  return (
    <DashboardSubPage
      eyebrow="Purchase"
      title="Arrivals Today"
      description="Delivery arrival board for purchase loads and supplier dispatches."
      backHref="/purchaseLedgerSection"
      backLabel="Back to Purchase Dashboard"
      metrics={[
        { label: "Expected", value: "3 Loads", note: "Today", icon: "schedule" },
        { label: "Checked In", value: "1 Load", note: "Gate record", icon: "fact_check", tone: "success" },
        { label: "Delayed", value: "1 Load", note: "Needs follow-up", icon: "warning", tone: "warning" },
      ]}
      table={{
        title: "Arrival Schedule",
        columns: ["Vehicle", "Supplier", "Time", "Volume", "Status"],
        rows: [
          ["T-882", "Titan Mfg Inc.", "08:30 AM", "18,000 L", "Checked In"],
          ["T-883", "Titan Mfg Inc.", "11:45 AM", "18,000 L", "Expected"],
          ["O-104", "Oasis Energy Fleet", "02:15 PM", "22,000 L", "Estimated"],
        ],
      }}
    />
  );
}
