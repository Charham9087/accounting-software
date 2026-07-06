import DashboardSubPage from "@/components/dashboardSubPage";

export default function BorderArrivalsPage() {
  return (
    <DashboardSubPage
      eyebrow="Border"
      title="Border Arrivals"
      description="Static gate arrival board for border delivery coordination."
      backHref="/BorderSection"
      backLabel="Back to Border Dashboard"
      table={{
        title: "Arrival Queue",
        columns: ["Vehicle", "Supplier", "Arrival", "Gate", "Status"],
        rows: [
          ["T-882", "Titan Mfg Inc.", "08:30 AM", "Gate 1", "Checked In"],
          ["T-883", "Titan Mfg Inc.", "11:45 AM", "Gate 2", "Expected"],
          ["O-104", "Oasis Energy Fleet", "02:15 PM", "Gate 3", "Estimated"],
        ],
      }}
      metrics={[
        { label: "Arrivals", value: "3", note: "Today", icon: "schedule" },
        { label: "Cleared", value: "1", note: "Gate processed", icon: "verified", tone: "success" },
        { label: "Pending", value: "2", note: "Awaiting arrival", icon: "pending_actions", tone: "warning" },
      ]}
    />
  );
}
